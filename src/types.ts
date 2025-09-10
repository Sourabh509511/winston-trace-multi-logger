import * as winston from 'winston';

export interface MultiArgsLoggerOptions extends winston.LoggerOptions {
    multiArgs?: boolean;
}

export interface WinstonMultiArgsLogger extends winston.Logger {
    // Override methods to support multiple arguments
    log(level: string, ...messages: any[]): this;
    error(...messages: any[]): this;
    warn(...messages: any[]): this;
    info(...messages: any[]): this;
    verbose(...messages: any[]): this;
    debug(...messages: any[]): this;
    silly(...messages: any[]): this;
    
    // Preserve all Winston methods
    add(transport: winston.transport): this;
    remove(transport: winston.transport): this;
}