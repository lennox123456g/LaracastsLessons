<?php
//Inheritance 


class Subscription
{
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

class BillableSubscription extends Subscription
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