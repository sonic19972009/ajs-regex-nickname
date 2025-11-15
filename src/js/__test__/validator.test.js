import { strict as assert } from 'assert';
import Validator from '../validator.js';

const validator = new Validator();

describe('Validator', () => {
  describe('validateUsername', () => {

    it('должен возвращать true для корректного имени', () => {
      assert.strictEqual(validator.validateUsername('User123'), true);
      assert.strictEqual(validator.validateUsername('Mark_1'), true);
      assert.strictEqual(validator.validateUsername('John-Doe'), true);
      assert.strictEqual(validator.validateUsername('Alex99'), true);
    });

    it('должен возвращать false для имени, начинающегося или заканчивающегося недопустимым символом', () => {
      assert.strictEqual(validator.validateUsername('_Username'), false);
      assert.strictEqual(validator.validateUsername('-User'), false);
      assert.strictEqual(validator.validateUsername('1User'), false);
      assert.strictEqual(validator.validateUsername('User_'), false);
      assert.strictEqual(validator.validateUsername('User-'), false);
      assert.strictEqual(validator.validateUsername('User1-'), false);
    });

    it('должен возвращать false для имени с более чем 3 цифрами подряд', () => {
      assert.strictEqual(validator.validateUsername('User1234'), false);
      assert.strictEqual(validator.validateUsername('A12345B'), false);
    });

    it('должен возвращать false для имени с недопустимыми символами', () => {
      assert.strictEqual(validator.validateUsername('User!@#'), false);
      assert.strictEqual(validator.validateUsername('Name$'), false);
    });

    it('должен возвращать false если передан не строковый тип', () => {
      assert.strictEqual(validator.validateUsername(123), false);
      assert.strictEqual(validator.validateUsername(null), false);
      assert.strictEqual(validator.validateUsername(undefined), false);
      assert.strictEqual(validator.validateUsername({}), false);
      assert.strictEqual(validator.validateUsername([]), false);
    });

  });
});
