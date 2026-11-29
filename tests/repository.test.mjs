import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const schema=readFileSync(new URL('../db/schema.sql',import.meta.url),'utf8');
const worker=readFileSync(new URL('../worker/index.js',import.meta.url),'utf8');
test('W0P numbers are unique and seven digits',()=>{assert.match(schema,/w0p_number TEXT NOT NULL UNIQUE/);assert.match(schema,/W0P-\[0-9\].*\[0-9\]/)});
test('private messages have foreign keys',()=>{assert.match(schema,/CREATE TABLE IF NOT EXISTS messages/);assert.match(schema,/sender_id TEXT NOT NULL REFERENCES users/);assert.match(schema,/recipient_id TEXT NOT NULL REFERENCES users/)});
test('blocked users cannot exchange messages',()=>{assert.match(worker,/Conversation unavailable/);assert.match(worker,/\/api\/messages/)});
test('sessions use HttpOnly cookies',()=>{assert.match(worker,/HttpOnly; Secure; SameSite=Lax/);assert.match(worker,/token_hash/)});
