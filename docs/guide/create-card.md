# Create a Server Card

Start with the smallest valid card in this repository:

```json
{
  "$schema": "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  "name": "example-org/minimal",
  "version": "1.0.0",
  "description": "Smallest valid Server Card."
}
```

This example is kept in
[`examples/ServerCard/valid/minimal.json`](https://github.com/modelcontextprotocol/ext-server-card/blob/main/examples/ServerCard/valid/minimal.json).
It shows the four required fields accepted by the current schema; it is a starting point, not
a complete connection configuration.

## Add connection details

To describe a remote endpoint, add a `remotes` entry. The schema also defines optional fields
for a display title, website, repository, icons, and metadata. See the
[JSON Schema](https://raw.githubusercontent.com/modelcontextprotocol/ext-server-card/main/schema.json)
for the complete shape and the
[templated remote example](https://github.com/modelcontextprotocol/ext-server-card/blob/main/examples/ServerCard/valid/templated-remote.json)
for one example of URL variables and headers.

Cards describe remote connectivity. They do not contain installation instructions or a list of
tools, resources, or prompts.

## Validate a card

The repository includes valid and invalid examples. From a checkout, run `npm install` once,
then `npm run validate` to check the examples against `schema.json`. The schema source is
[`schema.ts`](https://github.com/modelcontextprotocol/ext-server-card/blob/main/schema.ts);
the JSON Schema is generated from it.

For discovery and hosting details, see the
[technical reference](/reference/).
