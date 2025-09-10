import * as winston from 'winston';
import { format } from 'winston';
import { advancedMultiArgsFormat } from './formatter.ts';
import type { MultiArgsLoggerOptions } from './types.ts'

// type MultiArgsLoggerOptions = types.MultiArgsLoggerOptions;


// Extend Winston's Logger interface
class WinstonMultiArgsLoggerImpl {
    private logger: winston.Logger;
    
    constructor(options: MultiArgsLoggerOptions) {
        const { multiArgs = true, ...winstonOptions } = options;

        if (winstonOptions.transports) {
            winstonOptions.transports = winstonOptions.transports.filter(
                (transport: any) => transport !== undefined && transport !== null
            );
        } else {
            // Provide default transport if none specified
            winstonOptions.transports = [new winston.transports.Console()];
        }
        
        // Add multi-args formatting if enabled
        if (multiArgs) {
            winstonOptions.format = format.combine(
                advancedMultiArgsFormat()(),
                winstonOptions.format || format.simple()
            );
        }
        
        this.logger = winston.createLogger(winstonOptions);
    }
    
    // Proxy all Winston methods with multi-args support
    log(level: string, ...messages: any[]): this;
    log(level: string, message: string, ...meta: any[]): this;
    log(level: string, ...args: any[]): this {
        if (args.length > 1) {
            this.logger.log(level, this.processMultipleArgs(args));
        } else {
            this.logger.log(level, args);
        }
        return this;
    }
    
    error(...messages: any[]): this {
        return this.log('error', ...messages);
    }
    
    warn(...messages: any[]): this {
        return this.log('warn', ...messages);
    }
    
    info(...messages: any[]): this {
        return this.log('info', ...messages);
    }
    
    verbose(...messages: any[]): this {
        return this.log('verbose', ...messages);
    }
    
    debug(...messages: any[]): this {
        return this.log('debug', ...messages);
    }
    
    silly(...messages: any[]): this {
        return this.log('silly', ...messages);
    }
    
    // Preserve all Winston methods
    add(transport: winston.transport): this {
        this.logger.add(transport);
        return this;
    }
    
    remove(transport: winston.transport): this {
        this.logger.remove(transport);
        return this;
    }
    
    // Process multiple arguments into a formatted string
    private processMultipleArgs(args: any[]): string {
        return args.map(arg => {
            if (typeof arg === 'object' && arg !== null) {
                try {
                    return JSON.stringify(arg, null, 2);
                } catch {
                    return String(arg);
                }
            }
            return String(arg);
        }).join(', ');
    }
    
    // Proxy other Winston methods
    get level(): string {
        return this.logger.level;
    }
    
    set level(level: string) {
        this.logger.level = level;
    }
    
    get transports(): winston.transport[] {
        return this.logger.transports;
    }
    
}

// Factory function
export function createLogger(options: MultiArgsLoggerOptions = {}) {
    return new WinstonMultiArgsLoggerImpl(options);
}

// Re-export Winston for convenience
export { default as winston } from 'winston';
export { format, transports, createLogger as winstonCreateLogger } from 'winston';
