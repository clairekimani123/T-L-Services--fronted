import { type SchemaTypeDefinition } from 'sanity'

import {category} from './category'
import {product} from './product'
import {service} from './service'
import {siteSettings} from './siteSettings'
// ...then add siteSettings to the types array

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [category, product, service, siteSettings],
}

