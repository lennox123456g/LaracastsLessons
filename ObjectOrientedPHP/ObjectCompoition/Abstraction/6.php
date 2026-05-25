<?php
// Abstraction help us to avoit poointing to a specific service provider like stripe.paypal
class Subscription
{
    //this goes away because of DI    protected StripeBillingPortal $stripeBillingPortal; 
    //$stripeBillingportal is of type StripeBillingPortal
    public  function __construct(protected BillingPortal $billingPortal)
    {
        //a requirement that must be satisfied
    //behavior
    }
    public function create()
    {
        //nteract with a billing service provider like stripe
        //get a stripe customer 
        // get a stripe subscription

        //There is nedd to get method to inetract with a stripe customer/ subscription

        $this->stripeBillingPortal->getCustomer();

    }
    public function cancel()
    {
        
    }
    public function invoice()
    {
        
    }
    public function swap( string $newPlan)
    {
        
    }
    
        

}


//interfaces have no behavior they just declare a contract
interface BillingPortal //subscripton the hass to use it
{
    public function getCustomer(); 
    public function getSubscription();
}

//this code is like our get way to stripe
class BrainTreeBillingPortal  implements BillingPortal
{//Billable subsription classs
    public function getCustomer()
    {
        //good ut inheritance wiuld be better
    }
    public function getSubscription()
    {
        //good but inheritance wiuld be better
    }
}


$subscription = new Subscription(
    new StripeBillingPortal()//this is to satisfy the billing portal requirement
);
$subscription = new Subscription(
    new BrainTreeBillingPortal()//this is to satisfy the billing portal requirement
);

$subscription -> create();