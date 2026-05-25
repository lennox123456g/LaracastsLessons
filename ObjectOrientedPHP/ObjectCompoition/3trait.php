<?php
//TRAITS are a collections of methods that can be mixed in any/multible classes in the codebase

//TRAITS


class Subscription
{
    use Billable;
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


//this code is like our get way to stripe
trait Billable //subscripton the hass to use it
{//Billable subsription classs
    protected function getStripeCustomer()
    {
        //good but inheritance wiuld be better
    }
    protected function getStripeSubscription()
    {
        //good but inheritance wiuld be better
    }
}