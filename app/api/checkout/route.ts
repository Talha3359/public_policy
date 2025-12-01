import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: '2024-11-20.acacia' as any,
});

export async function POST(req: Request) {
    console.log('=== Checkout API called ===');
    try {
        const body = await req.json();
        console.log('Request body:', body);
        const { priceId, planName } = body;

        if (!priceId || !planName) {
            console.error('Missing priceId or planName');
            return NextResponse.json({ error: 'Missing priceId or planName' }, { status: 400 });
        }

        // Create a Checkout Session
        // Since we don't have real price IDs from Stripe, we will create line items on the fly using price_data
        // In a real app, you would use price IDs from your Stripe Dashboard

        // Define prices based on planName for this demo
        let unitAmount = 0;
        if (planName === 'Basic') unitAmount = 2900; // $29.00
        if (planName === 'Pro') unitAmount = 9900; // $99.00
        if (planName === 'Enterprise') unitAmount = 29900; // $299.00

        console.log('Creating Stripe session for plan:', planName, 'with amount:', unitAmount);

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: `${planName} Plan`,
                        },
                        unit_amount: unitAmount,
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${req.headers.get('origin')}/?success=true`,
            cancel_url: `${req.headers.get('origin')}/pricing?canceled=true`,
        });

        console.log('Stripe session created:', session.id);
        console.log('Stripe session URL:', session.url);
        return NextResponse.json({ sessionId: session.id, url: session.url });
    } catch (err: any) {
        console.error('Stripe Checkout Error:', err);
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
