import { test } from 'node:test';
import assert from 'node:assert/strict';
import { approvedFrankfurtCampaign } from '../src/utils/frankfurtCampaign.js';

const path = '/blog/frankfurt-renter-packet-checklist-newcomers';
const prefix = '?utm_source=facebook&utm_medium=organic_social&utm_campaign=frankfurt_launch_dec26&utm_content=';

test('captures only the two approved Facebook variants', () => {
  for (const content of ['ozprix_page_flat_viewing', 'personal_profile_flat_viewing']) {
    assert.equal(approvedFrankfurtCampaign(path, prefix + content + '&private_probe=synthetic'), prefix + content);
  }
});

test('excludes missing, unknown or ambiguous campaigns and other pages', () => {
  assert.equal(approvedFrankfurtCampaign(path, ''), '');
  assert.equal(approvedFrankfurtCampaign(path, prefix + 'unknown'), '');
  assert.equal(approvedFrankfurtCampaign(path, prefix + 'ozprix_page_flat_viewing&utm_source=facebook'), '');
  assert.equal(approvedFrankfurtCampaign('/login', prefix + 'personal_profile_flat_viewing'), '');
});
