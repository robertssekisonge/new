"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatSuccessResponse = exports.formatErrorResponse = exports.createLogger = exports.PhotoUploadLogger = void 0;
const uuid_1 = require("uuid");
class PhotoUploadLogger {
    requestId;
    timestamp;
    startTime;
    constructor(action, userId, studentId) {
        this.requestId = (0, uuid_1.v4)().substring(0, 8);
        this.timestamp = new Date().toISOString();
        this.startTime = Date.now();
        // Log request initiation
        this.info(`📸 ${action} request initiated`);
        if (userId)
            this.info(`👤 User ID: ${userId}`);
        if (studentId)
            this.info(`👤 Student ID: ${studentId}`);
    }
    formatMessage(message) {
        return `[${this.timestamp}] [${this.requestId}] ${message}`;
    }
    info(message) {
        console.log(this.formatMessage(message));
    }
    success(message) {
        console.log(this.formatMessage(`✅ ${message}`));
    }
    warning(message) {
        console.warn(this.formatMessage(`⚠️ ${message}`));
    }
    error(message, error) {
        console.error(this.formatMessage(`❌ ${message}`));
        if (error) {
            console.error(this.formatMessage(`📋 Error details:`), {
                message: error.message,
                stack: error.stack,
                name: error.name,
                code: error.code,
                meta: error.meta
            });
        }
    }
    requestDetails(req) {
        this.info(`📊 Request body size: ${JSON.stringify(req.body).length} characters`);
        this.info(`🌐 User agent: ${req.get('User-Agent') || 'Unknown'}`);
        this.info(`🌍 IP address: ${req.ip || req.connection.remoteAddress || 'Unknown'}`);
    }
    validationFailed(message, req) {
        this.error(`Validation failed: ${message}`);
        this.error(`📋 Request body keys: ${Object.keys(req.body).join(', ')}`);
    }
    fileTypeValidation(fileType, allowedTypes) {
        this.info(`🖼️ File type: ${fileType}`);
        if (!allowedTypes.includes(fileType)) {
            this.error(`Invalid file type: ${fileType}`);
            this.error(`✅ Allowed types: ${allowedTypes.join(', ')}`);
        }
    }
    fileProcessing(fileName, filePath, fileExtension) {
        this.info(`📁 Generated filename: ${fileName}`);
        this.info(`📁 Full file path: ${filePath}`);
        this.info(`📁 File extension: ${fileExtension}`);
    }
    directoryCheck(uploadsDir) {
        if (!require('fs').existsSync(uploadsDir)) {
            this.info(`📁 Creating uploads directory: ${uploadsDir}`);
            require('fs').mkdirSync(uploadsDir, { recursive: true });
            this.success(`Uploads directory created successfully`);
        }
        else {
            this.success(`Uploads directory already exists: ${uploadsDir}`);
        }
    }
    fileDataInfo(base64Data, buffer) {
        this.info(`📊 Base64 data length: ${base64Data.length} characters`);
        this.info(`📊 Base64 data preview: ${base64Data.substring(0, 50)}...`);
        this.info(`📊 Buffer size: ${buffer.length} bytes`);
        this.info(`📊 Buffer size in MB: ${(buffer.length / (1024 * 1024)).toFixed(2)} MB`);
    }
    fileWrite(writeTime, stats) {
        this.success(`File written successfully in ${writeTime}ms`);
        this.success(`File verification: ${stats.size} bytes written`);
        this.info(`📅 File created at: ${stats.birthtime.toISOString()}`);
    }
    databaseUpdate(userId, studentId) {
        const target = userId ? `user: ${userId}` : `student: ${studentId}`;
        this.info(`🗄️ Updating database for ${target}`);
        return Date.now();
    }
    databaseSuccess(dbTime, userData) {
        this.success(`Database updated successfully in ${dbTime}ms`);
        if (userData) {
            if (userData.email) {
                this.info(`👤 User updated: ${userData.id} - ${userData.email}`);
            }
            else if (userData.firstName && userData.lastName) {
                this.info(`👤 Student updated: ${userData.id} - ${userData.firstName} ${userData.lastName}`);
            }
        }
    }
    databaseError(dbTime, error) {
        this.error(`Database update failed after ${dbTime}ms`, error);
    }
    uploadComplete(totalTime, action, isNew = false) {
        const prefix = isNew ? '🆕 New' : '🎉';
        this.success(`${prefix} ${action} completed successfully in ${totalTime}ms`);
    }
    uploadFailed(totalTime, action, error) {
        this.error(`${action} failed after ${totalTime}ms`, error);
    }
    getRequestId() {
        return this.requestId;
    }
    getTimestamp() {
        return this.timestamp;
    }
    getPerformanceMetrics() {
        const totalTime = Date.now() - this.startTime;
        return { totalTime };
    }
    addFileWriteTime(writeTime) {
        const metrics = this.getPerformanceMetrics();
        metrics.fileWriteTime = writeTime;
        return metrics;
    }
    addDatabaseTime(dbTime) {
        const metrics = this.getPerformanceMetrics();
        metrics.databaseTime = dbTime;
        return metrics;
    }
    // Static utility methods
    static logRequestStart(action, userId, studentId) {
        return new PhotoUploadLogger(action, userId, studentId);
    }
    static formatErrorResponse(error, requestId, timestamp, performance) {
        const response = {
            error,
            requestId,
            timestamp
        };
        if (performance) {
            response.performance = performance;
        }
        return response;
    }
    static formatSuccessResponse(data, requestId, timestamp, performance) {
        return {
            ...data,
            requestId,
            timestamp,
            performance
        };
    }
}
exports.PhotoUploadLogger = PhotoUploadLogger;
// Export convenience functions
exports.createLogger = PhotoUploadLogger.logRequestStart;
exports.formatErrorResponse = PhotoUploadLogger.formatErrorResponse;
exports.formatSuccessResponse = PhotoUploadLogger.formatSuccessResponse;
