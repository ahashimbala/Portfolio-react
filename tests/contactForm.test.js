import test from 'node:test';
import assert from 'node:assert/strict';
import {
  contactReducer,
  initialContact,
  validateField,
  validateForm,
} from '../src/utils/contactForm.js';

test('name validation rejects empty and whitespace-only values', () => {
  assert.equal(validateField('name', ''), 'Please enter your name.');
  assert.equal(validateField('name', '   '), 'Please enter your name.');
  assert.equal(validateField('name', 'Abdullahi'), '');
});

test('email validation rejects malformed addresses and accepts valid addresses', () => {
  assert.equal(validateField('email', 'not-an-email'), 'Enter a valid email address.');
  assert.equal(validateField('email', 'abdullahi@example.com'), '');
});

test('message validation requires at least ten non-whitespace characters', () => {
  assert.equal(validateField('message', ' short '), 'Please enter at least 10 characters.');
  assert.equal(validateField('message', 'This is long enough'), '');
});

test('form validation returns an error for each invalid field', () => {
  assert.deepEqual(validateForm({ name: '', email: 'bad', message: 'tiny' }), {
    name: 'Please enter your name.',
    email: 'Enter a valid email address.',
    message: 'Please enter at least 10 characters.',
  });
});

test('field reducer updates a value, its error, and resets submission status', () => {
  const state = { ...initialContact, status: 'error' };
  const next = contactReducer(state, { type: 'field', name: 'name', value: 'Abdullahi' });

  assert.equal(next.name, 'Abdullahi');
  assert.equal(next.errors.name, '');
  assert.equal(next.status, 'idle');
});

test('validate reducer stores all current validation errors', () => {
  const state = { ...initialContact, email: 'bad', message: 'short' };
  const next = contactReducer(state, { type: 'validate' });

  assert.equal(next.errors.name, 'Please enter your name.');
  assert.equal(next.errors.email, 'Enter a valid email address.');
  assert.equal(next.errors.message, 'Please enter at least 10 characters.');
});

test('reset reducer restores the initial form state', () => {
  const state = { name: 'A', email: 'a@b.com', message: 'Hello there', errors: {}, status: 'success' };
  assert.deepEqual(contactReducer(state, { type: 'reset' }), initialContact);
});
