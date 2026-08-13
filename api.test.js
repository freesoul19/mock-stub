const { expect } = require('chai');
const nock = require('nock');
const { getUserById } = require('./api');

describe('getUserById', () => {
  afterEach(() => {
    nock.cleanAll();
  });

  it('returns parsed user data on success (mocked HTTP response)', async () => {
    nock('https://jsonplaceholder.typicode.com')
      .get('/users/1')
      .reply(200, { id: 1, name: 'Leanne Graham', email: 'leanne@example.com', extraField: 'ignored' });

    const user = await getUserById(1);
    expect(user).to.deep.equal({ id: 1, name: 'Leanne Graham', email: 'leanne@example.com' });
  });

  it('throws a clear error when the API call fails (mocked 404 response)', async () => {
    nock('https://jsonplaceholder.typicode.com')
      .get('/users/999')
      .reply(404);

    try {
      await getUserById(999);
      throw new Error('Expected getUserById to throw, but it did not');
    } catch (err) {
      expect(err.message).to.equal('Failed to fetch user: 404');
    }
  });
});
