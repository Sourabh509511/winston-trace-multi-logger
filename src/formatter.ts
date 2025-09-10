import { format } from 'winston';
import logform from 'logform';

type TransformableInfo = logform.TransformableInfo;

export interface MultiArgsFormatOptions {
    separator?: string;
    stringifyObjects?: boolean;
    maxDepth?: number;
}

export const advancedMultiArgsFormat = (options: MultiArgsFormatOptions = {}) => 
    format((info: TransformableInfo) => {
        const {
            separator = ' ',
            stringifyObjects = true,
            maxDepth = 2
        } = options;

        if (Array.isArray(info[Symbol.for('splat')])) {
            const args = info[Symbol.for('splat')] as any[];
            if (args.length > 0) {
                const processedArgs = args.map(arg => 
                    processArg(arg, stringifyObjects, maxDepth)
                );
                info.message += separator + processedArgs.join(separator);
            }
        }
        
        return info;
    });

function processArg(arg: any, stringifyObjects: boolean, maxDepth: number): string {
    if (typeof arg === 'object' && arg !== null && stringifyObjects) {
        return JSON.stringify(arg, null, maxDepth);
    }
    return String(arg);
}
