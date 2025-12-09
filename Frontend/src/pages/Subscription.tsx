import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Check, Crown, Calendar, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

const subscriptionPlans = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 29.99,
    billing: 'per month',
    features: [
      'Access to all courses',
      'HD video streaming',
      'Download for offline viewing',
      'Progress tracking',
      'Certificate of completion',
      'Community access'
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: 299.99,
    billing: 'per year',
    originalPrice: 359.88,
    savings: 59.89,
    popular: true,
    features: [
      'Everything in Monthly',
      'Priority support',
      'Exclusive content',
      'Early access to new courses',
      'Monthly live Q&A sessions',
      '2 months free'
    ],
  },
];

export const Subscription = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSubscribe = async (planId: string) => {
    if (!user) return;

    const plan = subscriptionPlans.find(p => p.id === planId);
    if (!plan) return;

    setIsLoading(true);
    setSelectedPlan(planId);

    try {
      // Create checkout session and redirect to payment gateway
      const response = await fetch('/api/subscription/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId,
          userId: user.id,
        }),
      });

      if (!response.ok) throw new Error('Failed to create checkout session');

      const { checkoutUrl } = await response.json();

      // Redirect to payment gateway (Stripe/PayPal)
      window.location.href = checkoutUrl;

    } catch (error) {
      toast.error('Failed to start checkout. Please try again.');
      throw error
      setIsLoading(false);
      setSelectedPlan(null);
    }
  };

  const handleCancelSubscription = async () => {
    setIsLoading(true);

    try {
      const response = await fetch('/api/subscription/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user?.id }),
      });

      if (!response.ok) throw new Error('Cancellation failed');

      toast.success('Subscription cancelled successfully');

      // Refresh user data to update UI
      // You might want to call a refresh function from AuthContext here

    } catch (error) {
      toast.error('Failed to cancel subscription');
      throw error
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">Choose Your Plan</h1>
          <p className="text-muted-foreground">
            Get unlimited access to our entire course library
          </p>
        </div>

        <Tabs defaultValue="plans" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="plans">Plans</TabsTrigger>
            <TabsTrigger value="current">Current Subscription</TabsTrigger>
          </TabsList>

          <TabsContent value="plans">
            {/* Current Status Banner */}
            {user.subscriptionStatus !== 'active' && (
              <Card className="mb-6 border-yellow-200 bg-yellow-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                    <span className="font-medium text-yellow-800">
                      You don't have an active subscription. Subscribe now to access all courses!
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Subscription Plans */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {subscriptionPlans.map((plan) => (
                <Card key={plan.id} className={`relative ${plan.popular ? 'border-primary' : ''}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="px-3 py-1">
                        <Crown className="h-3 w-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-2">
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="space-y-1">
                      <div className="text-3xl font-bold">${plan.price}</div>
                      <div className="text-sm text-muted-foreground">{plan.billing}</div>
                      {plan.savings && (
                        <div className="text-sm text-green-600 font-medium">
                          Save ${plan.savings.toFixed(2)}
                        </div>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-primary" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className="w-full"
                      onClick={() => handleSubscribe(plan.id)}
                      disabled={
                        isLoading ||
                        (user.subscriptionStatus === 'active' && user.currentSubscription === plan.id)
                      }
                      variant={plan.popular ? 'default' : 'outline'}
                    >
                      {isLoading && selectedPlan === plan.id ? (
                        'Redirecting to checkout...'
                      ) : user.subscriptionStatus === 'active' && user.currentSubscription === plan.id ? (
                        'Current Plan'
                      ) : (
                        `Subscribe for $${plan.price}`
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="current">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Current Subscription
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>Status</Label>
                    <div className="mt-1">
                      <Badge variant={user.subscriptionStatus === 'active' ? 'default' : 'destructive'}>
                        {user.subscriptionStatus}
                      </Badge>
                    </div>
                  </div>

                  {user.currentSubscription && (
                    <div>
                      <Label>Plan</Label>
                      <div className="mt-1 font-medium capitalize">
                        {user.currentSubscription}
                      </div>
                    </div>
                  )}

                  {user.subscriptionExpiresAt && (
                    <div>
                      <Label>Next Billing Date</Label>
                      <div className="mt-1 font-medium">
                        {new Date(user.subscriptionExpiresAt).toLocaleDateString()}
                      </div>
                    </div>
                  )}
                </div>

                {user.subscriptionStatus === 'active' && (
                  <div className="pt-4 border-t">
                    <Button
                      variant="destructive"
                      onClick={handleCancelSubscription}
                      disabled={isLoading}
                    >
                      {isLoading ? 'Cancelling...' : 'Cancel Subscription'}
                    </Button>
                    <p className="text-sm text-muted-foreground mt-2">
                      Your subscription will remain active until {user.subscriptionExpiresAt && new Date(user.subscriptionExpiresAt).toLocaleDateString()}.
                    </p>
                  </div>
                )}

                {user.subscriptionStatus !== 'active' && (
                  <div className="text-center py-4">
                    <p className="text-muted-foreground mb-4">
                      You don't have an active subscription
                    </p>
                    <Button onClick={() => {
                      const plansTab = document.querySelector('[value="plans"]') as HTMLElement;
                      plansTab?.click();
                    }}>
                      View Plans
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-sm font-medium text-muted-foreground">{children}</div>;
}