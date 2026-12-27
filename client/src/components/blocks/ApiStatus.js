import React from 'react'

const ApiStatus = ({ loading, error }) => {
  if (error) {
    return <p className='text-center text-danger fs-5 my-4'>Could not load this content. Please refresh the page.</p>
  }
  if (loading) {
    return (
      <div className='text-center my-4'>
        <div className='spinner-border text-primary' role='status'>
          <span className='visually-hidden'>Loading...</span>
        </div>
      </div>
    )
  }
  return null
}

export default ApiStatus
