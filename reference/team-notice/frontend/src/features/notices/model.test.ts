import { describe, expect, it } from 'vitest';
import { BODY_MAX, TITLE_MAX, validateDraft } from './model';

describe('validateDraft', () => {
  it('accepts titles of 1 to 60 characters and bodies of 1 to 500 characters', () => {
    expect(validateDraft({ title: '가', body: '나' })).toEqual({});
    expect(validateDraft({ title: '가'.repeat(TITLE_MAX), body: '나'.repeat(BODY_MAX) })).toEqual({});
  });

  it('rejects empty, whitespace-only, and too long input with a reason', () => {
    expect(validateDraft({ title: '   ', body: '본문' }).title).toBe('제목은 1~60자로 입력하세요.');
    expect(validateDraft({ title: '가'.repeat(TITLE_MAX + 1), body: '본문' }).title).toBe('제목은 1~60자로 입력하세요.');
    expect(validateDraft({ title: '제목', body: '' }).body).toBe('본문은 1~500자로 입력하세요.');
    expect(validateDraft({ title: '제목', body: '나'.repeat(BODY_MAX + 1) }).body).toBe('본문은 1~500자로 입력하세요.');
  });
});
