import React from 'react'

const SalesPerformance = () => {
  return (
    <div>
      <h1 className='mb-5'>Real-time overview of your sales pipeline• Last updated: 11:23:04 PM</h1>
      <p className='mb-8'>Welcome to VALOS internal panel, test!</p>
      <div className='grid grid-cols-2 gap-5 mb-10 mm:grid-cols-4'>
        <div className='dashboard-card'>
          <h3>Total Leads</h3>
          <h1>0</h1>
          <p>All leads in system</p>
        </div>
        <div className='dashboard-card'>
          <h3>New Leads</h3>
          <h1>0</h1>
          <p>Awaiting first contact</p>
        </div>
        <div className='dashboard-card'>
          <h3>Contacted</h3>
          <h1>0</h1>
          <p>Initial contact made</p>
        </div>
        <div className='dashboard-card'>
          <h3>Qualified</h3>
          <h1>0</h1>
          <p>Meeting criteria</p>
        </div>
        <div className='dashboard-card'>
          <h3>Converted</h3>
          <h1>0</h1>
          <p>Successfully closed</p>
        </div>
        <div className='dashboard-card'>
          <h3>Lost</h3>
          <h1>0</h1>
          <p>Opportunities lost</p>
        </div>
      </div>
      <div className='grid grid-cols-1 gap-5 mb-10 mm:grid-cols-2'>
        <div className='dashboard-card'>
          <h3>Conversion Rate</h3>
          <h1>0</h1>
          <p>Track new & contacted client leads.</p>
        </div>
        <div className='dashboard-card'>
          <h3>55</h3>
          <p>Track new & contacted client leads.</p>
        </div>
      </div>
      <div className='grid grid-cols-1 gap-5 mb-10 mm:grid-cols-2'>
        <div className='dashboard-card'>
          <h3>Sales Leads</h3>
          <h1>0</h1>
          <p>Track new & contacted client leads.</p>
        </div>
      </div>
      <div>
        <div className='card p-5'>
          <h3 className='mb-5'>Quick Action</h3>
          <div className='flex gap-4'>
            <button className='w-[140px] btn'>+ New Costing</button>
            <button className='btn2 w-[140px]'>View All Leads</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SalesPerformance
