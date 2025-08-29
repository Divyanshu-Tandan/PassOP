import React from 'react'

function About() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">About Password Manager</h1>
      <div className="prose max-w-none">
        <p className="mb-4">
          Welcome to our Password Manager application! This secure tool helps you manage and organize
          your passwords effectively while maintaining the highest level of security.
        </p>
        <p className="mb-4">
          Our password manager ensures that your sensitive information is protected using strong
          encryption methods while providing an easy-to-use interface for managing your credentials.
        </p>
        <h2 className="text-2xl font-bold mt-6 mb-3">Features</h2>
        <ul className="list-disc pl-5 mb-4">
          <li>Secure password storage</li>
          <li>Password generation</li>
          <li>Easy organization and management</li>
          <li>User-friendly interface</li>
        </ul>
      </div>
    </div>
  )
}

export default About
