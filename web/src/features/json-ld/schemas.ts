import z from 'zod'

export const JsonLDSchema = z.object({
  jsonLdOrganization: z.string(),
  jsonLdWebsite: z.string(),
  jsonLdPerson: z.string(),
})

