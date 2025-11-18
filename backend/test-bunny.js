require('dotenv').config();
const axios = require('axios');

const testBunnyConnection = async () => {
  console.log('Testing Bunny.net Connection...\n');

  // Display config (partially hidden for security)
  console.log('Configuration:');
  console.log('- Storage Zone:', process.env.BUNNY_STORAGE_ZONE);
  console.log('- Storage Password:', process.env.BUNNY_STORAGE_PASSWORD ?
    `${process.env.BUNNY_STORAGE_PASSWORD.substring(0, 8)}...${process.env.BUNNY_STORAGE_PASSWORD.slice(-4)}` :
    'NOT SET');
  console.log('- CDN Hostname:', process.env.BUNNY_CDN_HOSTNAME);
  console.log('- Storage Endpoint:', process.env.BUNNY_STORAGE_ENDPOINT || 'https://storage.bunnycdn.com');
  console.log('');

  if (!process.env.BUNNY_STORAGE_PASSWORD || !process.env.BUNNY_STORAGE_ZONE) {
    console.error('❌ Missing BUNNY_STORAGE_PASSWORD or BUNNY_STORAGE_ZONE in .env file');
    return;
  }

  // Test 1: List storage zone contents (should work with correct credentials)
  console.log('Test 1: Listing storage zone contents...');
  try {
    const storageEndpoint = process.env.BUNNY_STORAGE_ENDPOINT || 'https://storage.bunnycdn.com';
    const listUrl = `${storageEndpoint}/${process.env.BUNNY_STORAGE_ZONE}/`;
    console.log('URL:', listUrl);

    const response = await axios.get(listUrl, {
      headers: {
        'AccessKey': process.env.BUNNY_STORAGE_PASSWORD,
      },
    });

    console.log('✅ Success! Storage zone is accessible.');
    console.log('Storage contents:', response.data.length, 'items found\n');
  } catch (error) {
    console.error('❌ Failed to access storage zone');
    console.error('Status:', error.response?.status);
    console.error('Error:', error.response?.data);
    console.error('\nPossible issues:');
    console.error('1. Wrong Storage Zone Password (get it from: Storage > Your Zone > FTP & API Access > Password)');
    console.error('2. Using Account API Key instead of Storage Zone Password');
    console.error('3. Wrong storage zone name (check exact spelling and capitalization)');
    console.error('4. Wrong storage endpoint/region (check hostname in FTP & API Access)\n');
    return;
  }

  // Test 2: Upload a small test file
  console.log('Test 2: Uploading a test file...');
  try {
    const storageEndpoint = process.env.BUNNY_STORAGE_ENDPOINT || 'https://storage.bunnycdn.com';
    const testContent = Buffer.from('Hello from MovieFlix!');
    const uploadUrl = `${storageEndpoint}/${process.env.BUNNY_STORAGE_ZONE}/test.txt`;

    await axios.put(uploadUrl, testContent, {
      headers: {
        'AccessKey': process.env.BUNNY_STORAGE_PASSWORD,
        'Content-Type': 'application/octet-stream',
      },
    });

    console.log('✅ Test file uploaded successfully!');
    console.log('CDN URL:', `https://${process.env.BUNNY_CDN_HOSTNAME}/test.txt`);
    console.log('\n✅ All tests passed! Your Bunny.net configuration is correct.\n');
  } catch (error) {
    console.error('❌ Failed to upload test file');
    console.error('Status:', error.response?.status);
    console.error('Error:', error.response?.data, '\n');
  }
};

testBunnyConnection();
