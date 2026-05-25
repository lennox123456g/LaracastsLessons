<?php
//Compostion referes to combining various types to build up more complex behavior/
//or whne one one object or class has a pointer tpo another object/class




class Subscription
{
    protected StripeBillingPortal $stripeBillingPortal; 
    //$stripeBillingportal is of type StripeBillingPortal
    public  function __construct()
    {
        $this->stripeBillingPortal = new StripeBillingPortal();
        ////$this assigns stuff to property
    }
    //behavior
    public function create()
    {
        //nteract with a billing service provider like stripe
        //get a stripe customer 
        // get a stripe subscription

        //There is nedd to get method to inetract with a stripe customer/ subscription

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

$stripeBillingPortal = new stripeBillingPortal();
$stripeBillingPortal -> getCustomer();


//SO NOW SUBSCRIPTION IS COMPOSED OF A STRIPE BILLING PORTAL