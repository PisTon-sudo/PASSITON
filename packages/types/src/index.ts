import { z } from "zod";

/**
 * Shared schemas/types across web + mobile + API.
 * We'll expand this in Step 3 (DTOs) and Step 7 (AI features).
 */

export const HealthDto = z.object({
  ok: z.boolean()
});

export type HealthDto = z.infer<typeof HealthDto>;

