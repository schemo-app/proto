// Code generated from schema/snapshot.v1.json by quicktype. DO NOT EDIT.
package snapshot

import "time"

import "encoding/json"

func UnmarshalSnapshot(data []byte) (Snapshot, error) {
	var r Snapshot
	err := json.Unmarshal(data, &r)
	return r, err
}

func (r *Snapshot) Marshal() ([]byte, error) {
	return json.Marshal(r)
}

// Current v1 writer model. Readers preserve compatibility with earlier v1 documents by
// applying zero defaults for omitted fields. Arrays may be null in Go JSON output.
type Snapshot struct {
	Format       string        `json:"format"`
	Version      int64         `json:"version"`
	Generator    Generator     `json:"generator"`
	Locale       string        `json:"locale"`
	Collection   Collection    `json:"collection"`
	Environment  Environment   `json:"environment"`
	Environments []Environment `json:"environments"`
	Prose        Prose         `json:"prose"`
	Changes      []Release     `json:"changes"`
	Options      Options       `json:"options"`
}

type Release struct {
	At       time.Time `json:"at"`
	Items    []Item    `json:"items"`
	Revision int64     `json:"revision"`
}

type Item struct {
	Sign   string   `json:"sign"`
	Method string   `json:"method"`
	Name   string   `json:"name"`
	Fields []string `json:"fields"`
}

type Collection struct {
	ID          string     `json:"id"`
	Name        string     `json:"name"`
	Description string     `json:"description"`
	Groups      []Group    `json:"groups"`
	Variables   []Variable `json:"variables"`
}

type Group struct {
	ID          string     `json:"id"`
	Name        string     `json:"name"`
	Description string     `json:"description"`
	Endpoints   []Endpoint `json:"endpoints"`
}

type Endpoint struct {
	ID          string      `json:"id"`
	Name        string      `json:"name"`
	Method      string      `json:"method"`
	Path        string      `json:"path"`
	Description string      `json:"description"`
	Parameters  []Parameter `json:"parameters"`
	Body        *Body       `json:"body"`
	Responses   []Response  `json:"responses"`
	Protocol    *Protocol   `json:"protocol,omitempty"`
	Operation   *string     `json:"operation,omitempty"`
	Variables   *string     `json:"variables,omitempty"`
	// What runs around the request, the collection's first and the request's own last. Written
	// only when the page shows scripts.
	Scripts    []Script `json:"scripts,omitempty"`
	Deprecated *bool    `json:"deprecated,omitempty"`
}

type Body struct {
	Fields  []Field `json:"fields"`
	Example string  `json:"example"`
}

type Field struct {
	// A nested field is named by its path: `prices[].price_type_id` is a field of each object
	// of the array `prices`.
	Name        string `json:"name"`
	Type        string `json:"type"`
	Required    bool   `json:"required"`
	Description string `json:"description"`
	// What the description says the value is beyond its type: int64, date-time, uuid.
	Format *string `json:"format,omitempty"`
	// The type of an array's elements.
	Items      *string `json:"items,omitempty"`
	Nullable   *bool   `json:"nullable,omitempty"`
	Deprecated *bool   `json:"deprecated,omitempty"`
	// The values allowed, each as the text a request carries.
	Enum []string `json:"enum,omitempty"`
	// The value assumed when none is sent, as text.
	Default   *string  `json:"default,omitempty"`
	Minimum   *float64 `json:"minimum,omitempty"`
	Maximum   *float64 `json:"maximum,omitempty"`
	MinLength *int64   `json:"minLength,omitempty"`
	MaxLength *int64   `json:"maxLength,omitempty"`
	MinItems  *int64   `json:"minItems,omitempty"`
	MaxItems  *int64   `json:"maxItems,omitempty"`
	Example   *string  `json:"example,omitempty"`
}

type Parameter struct {
	Name        string `json:"name"`
	In          string `json:"in"`
	Type        string `json:"type"`
	Required    bool   `json:"required"`
	Description string `json:"description"`
	Example     string `json:"example"`
	// What the description says the value is beyond its type: int64, date-time, uuid.
	Format *string `json:"format,omitempty"`
	// The type of an array's elements.
	Items      *string `json:"items,omitempty"`
	Nullable   *bool   `json:"nullable,omitempty"`
	Deprecated *bool   `json:"deprecated,omitempty"`
	// The values allowed, each as the text a request carries.
	Enum []string `json:"enum,omitempty"`
	// The value assumed when none is sent, as text.
	Default   *string  `json:"default,omitempty"`
	Minimum   *float64 `json:"minimum,omitempty"`
	Maximum   *float64 `json:"maximum,omitempty"`
	MinLength *int64   `json:"minLength,omitempty"`
	MaxLength *int64   `json:"maxLength,omitempty"`
	MinItems  *int64   `json:"minItems,omitempty"`
	MaxItems  *int64   `json:"maxItems,omitempty"`
}

type Response struct {
	Status int64  `json:"status"`
	Name   string `json:"name"`
	Body   string `json:"body"`
	// What the status means, as the API description declares it; name tells one example of it
	// from another.
	Description *string `json:"description,omitempty"`
	// The body's fields as its schema declares them.
	Fields []Field `json:"fields,omitempty"`
}

// One level's script for one phase of a request.
type Script struct {
	// The level the script is written on: collection, folder or request. A string, not an enum,
	// so that the generated Go keeps the name Collection.
	Scope string `json:"scope"`
	Name  string `json:"name"`
	Phase Phase  `json:"phase"`
	Code  string `json:"code"`
}

type Variable struct {
	Key   string `json:"key"`
	Value string `json:"value"`
}

type Environment struct {
	Name    string `json:"name"`
	BaseURL string `json:"baseUrl"`
}

type Generator struct {
	Name    string `json:"name"`
	Version string `json:"version"`
}

type Options struct {
	Docs     bool  `json:"docs"`
	Examples bool  `json:"examples"`
	TryIt    bool  `json:"tryIt"`
	Scripts  *bool `json:"scripts,omitempty"`
}

type Prose struct {
	Lead   string `json:"lead"`
	Auth   string `json:"auth"`
	Errors string `json:"errors"`
	Limits string `json:"limits"`
}

type Protocol string

const (
	Gql  Protocol = "gql"
	Grpc Protocol = "grpc"
	SSE  Protocol = "sse"
	Ws   Protocol = "ws"
)

type Phase string

const (
	Post Phase = "post"
	Pre  Phase = "pre"
)

const Format = "schemo.collection-snapshot"
const Version = 1
