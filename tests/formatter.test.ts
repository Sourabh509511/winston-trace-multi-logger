import { advancedMultiArgsFormat } from '../src/formatter';

describe('Multi-Args Formatter', () => {
  test('should format comma-separated messages', () => {
    const info = {
      level: 'info',
      message: ['arg1', 'arg2', 'arg3']
    };
    debugger;
    const result = advancedMultiArgsFormat()().transform(info);
    console.log('result', result)
    expect(result).toEqual({
      level: 'info',
      message: 'arg1, arg2, arg3'
    });
  });

  test('should not modify non-comma-separated messages', () => {
    const info = {
      level: 'info',
      message: 'single message'
    };

    const result = advancedMultiArgsFormat()().transform(info);

    expect(result).toEqual(info);
  });

  test('should handle empty message', () => {
    const info = {
      level: 'info',
      message: ''
    };

    const result = advancedMultiArgsFormat()().transform(info);

    expect(result).toEqual(info);
  });

  test('should preserve other info properties', () => {
    const info = {
      level: 'info',
      message: 'test, message',
      timestamp: '2023-01-01',
      custom: 'property'
    };

    const result = advancedMultiArgsFormat()().transform(info);

    expect(result).toEqual({
      level: 'info',
      message: 'test, message',
      timestamp: '2023-01-01',
      custom: 'property'
    });
  });
});