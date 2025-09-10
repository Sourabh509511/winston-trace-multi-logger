import { createLogger } from '../src/index';
import { transports, format } from 'winston';

describe('Integration Tests', () => {
  test('should work with real console transport', () => {
    const consoleSpy = jest.spyOn(console, 'info').mockImplementation();

    const logger = createLogger({
      level: 'info',
      transports: [
        new transports.Console({
          format: format.simple()
        })
      ]
    });

    logger.info('Integration', 'test', 'passed');

    expect(consoleSpy).toHaveBeenCalled();
    const logMessage = consoleSpy.mock.calls[0][0];
    expect(logMessage).toContain('Integration, test, passed');

    consoleSpy.mockRestore();
  });

  test('should maintain Winston metadata functionality', () => {
    const mockLog = jest.fn();
    const transport = {
      log: mockLog,
      close: jest.fn(),
      silent: false
    } as any;

    const logger = createLogger({
      transports: [transport]
    });

    const metadata = { requestId: '123', userId: '456' };
    logger.info('Request processed', metadata);

    const call = mockLog.mock.calls[0][0];
    expect(call.message).toBe('Request processed');
    expect(call[Symbol.for('splat')]).toEqual([metadata]);
  });
});