import assert from 'assert';

async function runTests() {
  console.log('Running API Status e2e Test...');

  try {
    const res = await fetch('http://127.0.0.1:3001/api/users');
    const data = await res.json();
    
    assert.strictEqual(res.status, 200, 'Expected 200 OK from /users endpoint');
    assert.ok(Array.isArray(data), 'Expected response to be an array of users');
    assert.ok(data.length >= 3, 'Expected at least the 3 seeded mock users (Alice, Bob, Charlie)');
    
    const alice = data.find((u: any) => u.name === 'Alice');
    assert.ok(alice, 'Seeded user Alice should exist in the database');
    
    console.log('✅ API User Endpoint successfully returned seeded users.');
    console.log('All automated tests passed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Test failed:', err);
    process.exit(1);
  }
}

runTests();
