<?php
// DI is Just injecting the dependency into the class


class Subscription
{
    //this goes away because of DI    protected StripeBillingPortal $stripeBillingPortal; 
    //$stripeBillingportal is of type StripeBillingPortal
    public  function __construct(protected StripeBillingPortal $stripeBillingPortal)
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


//After writing this we make sure that e declare that subscription is composed of a stripe billingPortal
//UP

//this code is like our get way to stripe
class StripeBillingPortal //subscripton the hass to use it
{//Billable subsription classs
    public function getCustomer()
    {
        //good but inheritance wiuld be better
    }
    public function getSubscription()
    {
        //good but inheritance wiuld be better
    }
}

$subscription = new Subscription(
    new StripeBillingPortal()//this is to satisfy the billing portal requirement
);

$subscription -> create();