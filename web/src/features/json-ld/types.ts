import z from "zod";
import { JsonLDSchema } from "./schemas";

export type JsonLD = z.infer<typeof JsonLDSchema>