import { Schema } from "effect"

/** An Effect schema as a Ritmo codec: decodes saved JSON, encodes values back to it, and exposes Standard JSON Schema v1. */
export const codec = <
  S extends Schema.Top & { readonly DecodingServices: never; readonly EncodingServices: never }
>(
  schema: S
) => {
  const json = Schema.toCodecJson(schema)
  return {
    "~standard": Schema.toStandardJSONSchemaV1(Schema.toStandardSchemaV1(json))["~standard"],
    "~encode": Schema.toStandardSchemaV1(Schema.flip(json))
  }
}
