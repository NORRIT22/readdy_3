import Stripe from "stripe";

let stripeClient: Stripe | undefined;

/**
 * Create the Stripe SDK client only when a Stripe operation is actually used.
 * This keeps builds and non-payment features working when Stripe is not configured.
 */
function getStripeClient(): Stripe {
    const apiKey = process.env.STRIPE_API_KEY;

    if (!apiKey) {
        throw new Error(
            "Stripe is not configured. Set STRIPE_API_KEY before using subscription or payment features.",
        );
    }

    if (!stripeClient) {
        stripeClient = new Stripe(apiKey, {
            apiVersion: "2025-11-17.clover",
            typescript: true,
        });
    }

    return stripeClient;
}

export const stripe = new Proxy({} as Stripe, {
    get(_target, property) {
        const client = getStripeClient();
        const value = Reflect.get(client, property, client);

        return typeof value === "function" ? value.bind(client) : value;
    },
});
