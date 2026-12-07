import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import Ajv from 'ajv'
import addFormats from 'ajv-formats'

const schema = JSON.parse(await readFile(new URL('../../schema/snapshot.v1.json', import.meta.url), 'utf8'))
const fixture = JSON.parse(await readFile(new URL('../../schema/fixtures/v1.json', import.meta.url), 'utf8'))
const validator = new Ajv({ strict: true })
addFormats(validator)
const validate = validator.compile(schema)

test('current writer fixture conforms to the versioned schema, including nullable lists', () => {
    assert.equal(validate(fixture), true, JSON.stringify(validate.errors))
    assert.equal(fixture.environments, null)
})

test('schema rejects malformed structures and accidental secret fields in writer documents', () => {
    for (const mutate of [
        document => { document.format = 'another.format' },
        document => { document.version++ },
        document => { document.collection.groups = 'not a list' },
        document => { document.collection.groups[0].endpoints[0].body.fields[0].required = 'true' },
        document => { document.changes[0].at = 'not a timestamp' },
        document => { document.collection.variables[0].secret = 'must not be copied' },
    ]) {
        const changed = structuredClone(fixture)
        mutate(changed)
        assert.equal(validate(changed), false)
    }
})

test('publication endpoints carry the new protocols and examples without changing HTTP fixtures', () => {
    for (const protocol of ['gql', 'grpc', 'ws', 'sse']) {
        const document = structuredClone(fixture)
        const endpoint = document.collection.groups[0].endpoints[0]
        endpoint.protocol = protocol
        if (protocol === 'ws' || protocol === 'sse') {
            endpoint.method = 'GET'
            endpoint.body = null
        } else {
            endpoint.method = 'POST'
        }
        if (protocol === 'gql') {
            endpoint.operation = 'Lookup'
            endpoint.variables = '{"id":7}'
        }
        assert.equal(validate(document), true, JSON.stringify(validate.errors))
        endpoint.protocol = 'unknown'
        assert.equal(validate(document), false)
    }
})

test('a page that shows scripts carries each level of the chain and nothing unnamed', () => {
    const document = structuredClone(fixture)
    document.options.scripts = true
    const endpoint = document.collection.groups[0].endpoints[0]
    endpoint.scripts = [
        { scope: 'collection', name: 'Store', phase: 'pre', code: 'sign(request)' },
        { scope: 'request', name: 'List items', phase: 'post', code: 'check(response)' },
    ]
    assert.equal(validate(document), true, JSON.stringify(validate.errors))
    for (const mutate of [
        script => { script.phase = 'during' },
        script => { script.scope = 'workspace' },
        script => { delete script.code },
        script => { script.secret = 'must not be copied' },
    ]) {
        const changed = structuredClone(document)
        mutate(changed.collection.groups[0].endpoints[0].scripts[0])
        assert.equal(validate(changed), false)
    }
})

test('an endpoint read from an API description carries what its schemas declare, and earlier documents still read', () => {
    const document = structuredClone(fixture)
    const endpoint = document.collection.groups[0].endpoints[0]
    endpoint.deprecated = true
    Object.assign(endpoint.parameters[0], {
        type: 'integer', format: 'int32', enum: ['10', '50'], default: '10', deprecated: true,
        minimum: 1, maximum: 100,
    })
    endpoint.parameters.push({
        name: 'ids', in: 'query', type: 'array', items: 'integer', required: false,
        description: '', example: '', minItems: 1, maxItems: 20,
    })
    endpoint.body.fields.push({
        name: 'prices[].price_type_id', type: 'integer', required: true, description: 'Price type',
        nullable: true, minimum: 0, example: '3',
    }, {
        name: 'code', type: 'string', required: false, description: '', minLength: 1, maxLength: 64,
    })
    endpoint.responses = [
        { status: 200, name: 'One item', body: '{"id":1}', description: 'Found',
            fields: [{ name: 'id', type: 'integer', required: true, description: 'Identifier' }] },
        { status: 200, name: 'Empty', body: '{"id":null}', description: 'Found' },
        { status: 204, name: 'No content', body: '', description: 'Deleted' },
    ]
    assert.equal(validate(document), true, JSON.stringify(validate.errors))

    for (const mutate of [
        one => { one.parameters[0].enum = [10] },
        one => { one.parameters[0].maxLength = -1 },
        one => { one.body.fields[0].nullable = 'yes' },
        one => { one.responses[0].fields[0].secret = 'must not be copied' },
        one => { one.deprecated = 'true' },
    ]) {
        const changed = structuredClone(document)
        mutate(changed.collection.groups[0].endpoints[0])
        assert.equal(validate(changed), false)
    }
})
