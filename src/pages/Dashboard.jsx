import React from 'react'

const Dashboard = () => {
  return (
    <div>
      <h1 className='mb-5'>Dashboard</h1>
      <p className='mb-8'>Welcome to VALOS internal panel, test!</p>
      <div className='grid grid-cols-2 gap-5 mb-10 mm:grid-cols-4'>
        <div className='dashboard-card'>
          <h3>Sales Leads</h3>
          <h1>0</h1>
          <p>Track new & contacted client leads.</p>
        </div>
        <div className='dashboard-card'>
          <h3>Sales Leads</h3>
          <h1>0</h1>
          <p>Track new & contacted client leads.</p>
        </div>
        <div className='dashboard-card'>
          <h3>Sales Leads</h3>
          <h1>0</h1>
          <p>Track new & contacted client leads.</p>
        </div>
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

export default Dashboard
