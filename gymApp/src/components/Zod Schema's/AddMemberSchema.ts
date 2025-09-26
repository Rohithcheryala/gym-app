// gymApp/src/components/Zod Schema's/AddMemberSchema.ts

import { z } from "zod";

export const memberSchema = z.object({
  Member: z.string().min(1, "Name is required"),
  contact: z
    .string()
    .regex(/^\d{10}$/, "Phone number must be 10 digits"),
  payment: z
    .string()
    .regex(/^\d+$/, "Payment must be a number"),
  actions: z.enum(["Activate", "Paid", "Overdue"]),
  joinDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: "Join Date is invalid",
  }),
  endDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: "Next Payment Date is invalid",
  }),
}).refine((data) => {
  const join = new Date(data.joinDate);
  const end = new Date(data.endDate);
  const diff = (end.getTime() - join.getTime()) / (1000 * 60 * 60 * 24);
  return diff === 30;
}, {
  message: "Next Payment Date must be exactly 30 days after Join Date",
  path: ["endDate"],
});
