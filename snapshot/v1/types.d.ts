// Code generated from schema/snapshot.v1.json by quicktype. DO NOT EDIT.

/**
 * Current v1 writer model. Readers preserve compatibility with earlier v1 documents by
 * applying zero defaults for omitted fields. Arrays may be null in Go JSON output.
 */
export interface Snapshot {
    format:       string;
    version:      number;
    generator:    Generator;
    locale:       string;
    collection:   Collection;
    environment:  Environment;
    environments: Environment[] | null;
    prose:        Prose;
    changes:      Release[] | null;
    options:      Options;
}

export interface Release {
    at:       string;
    items:    Item[] | null;
    revision: number;
}

export interface Item {
    sign:   string;
    method: string;
    name:   string;
    fields: string[] | null;
}

export interface Collection {
    id:          string;
    name:        string;
    description: string;
    groups:      Group[] | null;
    variables:   Variable[] | null;
}

export interface Group {
    id:          string;
    name:        string;
    description: string;
    endpoints:   Endpoint[] | null;
}

export interface Endpoint {
    id:          string;
    name:        string;
    method:      string;
    path:        string;
    description: string;
    parameters:  Parameter[] | null;
    body:        Body | null;
    responses:   Response[] | null;
    protocol?:   Protocol;
    operation?:  string;
    variables?:  string;
    /**
     * What runs around the request, the collection's first and the request's own last. Written
     * only when the page shows scripts.
     */
    scripts?:    Script[];
    deprecated?: boolean;
}

export interface Body {
    fields:  Field[] | null;
    example: string;
}

export interface Field {
    /**
     * A nested field is named by its path: `prices[].price_type_id` is a field of each object
     * of the array `prices`.
     */
    name:        string;
    type:        string;
    required:    boolean;
    description: string;
    /**
     * What the description says the value is beyond its type: int64, date-time, uuid.
     */
    format?: string;
    /**
     * The type of an array's elements.
     */
    items?:      string;
    nullable?:   boolean;
    deprecated?: boolean;
    /**
     * The values allowed, each as the text a request carries.
     */
    enum?: string[];
    /**
     * The value assumed when none is sent, as text.
     */
    default?:   string;
    minimum?:   number;
    maximum?:   number;
    minLength?: number;
    maxLength?: number;
    minItems?:  number;
    maxItems?:  number;
    example?:   string;
}

export interface Parameter {
    name:        string;
    in:          string;
    type:        string;
    required:    boolean;
    description: string;
    example:     string;
    /**
     * What the description says the value is beyond its type: int64, date-time, uuid.
     */
    format?: string;
    /**
     * The type of an array's elements.
     */
    items?:      string;
    nullable?:   boolean;
    deprecated?: boolean;
    /**
     * The values allowed, each as the text a request carries.
     */
    enum?: string[];
    /**
     * The value assumed when none is sent, as text.
     */
    default?:   string;
    minimum?:   number;
    maximum?:   number;
    minLength?: number;
    maxLength?: number;
    minItems?:  number;
    maxItems?:  number;
}

export type Protocol = "gql" | "grpc" | "ws" | "sse";

export interface Response {
    status: number;
    name:   string;
    body:   string;
    /**
     * What the status means, as the API description declares it; name tells one example of it
     * from another.
     */
    description?: string;
    /**
     * The body's fields as its schema declares them.
     */
    fields?: Field[];
}

/**
 * One level's script for one phase of a request.
 */
export interface Script {
    /**
     * The level the script is written on: collection, folder or request. A string, not an enum,
     * so that the generated Go keeps the name Collection.
     */
    scope: string;
    name:  string;
    phase: Phase;
    code:  string;
}

export type Phase = "pre" | "post";

export interface Variable {
    key:   string;
    value: string;
}

export interface Environment {
    name:    string;
    baseUrl: string;
}

export interface Generator {
    name:    string;
    version: string;
}

export interface Options {
    docs:     boolean;
    examples: boolean;
    tryIt:    boolean;
    scripts?: boolean;
}

export interface Prose {
    lead:   string;
    auth:   string;
    errors: string;
    limits: string;
}
