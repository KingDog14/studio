'use server';

import { z } from 'zod';

const emailSchema = z.string().email({ message: "Invalid email address." });

export async function subscribeToNewsletter(prevState: any, formData: FormData) {
  const email = formData.get('email');
  
  const validatedEmail = emailSchema.safeParse(email);

  if (!validatedEmail.success) {
    return {
      message: validatedEmail.error.flatten().fieldErrors.email?.[0] || 'Invalid email format.',
      success: false,
    };
  }

  // Here you would typically add the email to your database or mailing list service.
  // For this demo, we'll just log it and simulate success.
  console.log(`New subscriber: ${validatedEmail.data}`);

  return {
    message: `Thanks for subscribing! We'll notify ${validatedEmail.data} at launch.`,
    success: true,
  };
}
