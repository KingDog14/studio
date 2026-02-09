'use client';

import { useFormStatus } from 'react-dom';
import { useActionState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { subscribeToNewsletter } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { ArrowRight, Loader2 } from 'lucide-react';

const initialState = {
  message: '',
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" aria-disabled={pending} disabled={pending} className="w-full md:w-auto bg-accent hover:bg-accent/90 text-accent-foreground font-bold shrink-0">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {pending ? 'Subscribing...' : 'Notify Me'}
      {!pending && <ArrowRight className="ml-2 h-4 w-4" />}
    </Button>
  );
}

export function NewsletterSection() {
  const [state, formAction] = useActionState(subscribeToNewsletter, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: 'Success!',
          description: state.message,
        });
        formRef.current?.reset();
      } else {
        toast({
          title: 'Error',
          description: state.message,
          variant: 'destructive',
        });
      }
    }
  }, [state, toast]);

  return (
    <section id="newsletter" className="py-24 bg-primary/5 scroll-mt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Don't Miss the Carnage</h2>
          <p className="text-lg text-muted-foreground">
            Sign up to be the first to know when HOOM is unleashed upon the world. No spam, only fire.
          </p>
          <form ref={formRef} action={formAction} className="mt-8 flex flex-col md:flex-row gap-4 items-center justify-center">
            <Input
              type="email"
              name="email"
              placeholder="Your email address"
              required
              className="max-w-md w-full text-base bg-card border-border focus:ring-accent"
              aria-label="Email for newsletter"
            />
            <SubmitButton />
          </form>
        </div>
      </div>
    </section>
  );
}
