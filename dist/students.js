"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var client_1 = require("@prisma/client");
var path = require("path"); // Added for file path handling
var router = (0, express_1.Router)();
var prisma = new client_1.PrismaClient();
// Get all students
router.get('/', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var students, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, prisma.student.findMany({
                        orderBy: { createdAt: 'desc' }
                    })];
            case 1:
                students = _a.sent();
                res.json(students);
                return [3 /*break*/, 3];
            case 2:
                error_1 = _a.sent();
                console.error('Error fetching students:', error_1);
                res.status(500).json({ error: 'Failed to fetch students' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Get enrolled students only (for search functionality)
router.get('/enrolled', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var enrolledStudents, error_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            status: 'active',
                            sponsorshipStatus: 'enrolled'
                        },
                        orderBy: { createdAt: 'desc' }
                    })];
            case 1:
                enrolledStudents = _a.sent();
                res.json(enrolledStudents);
                return [3 /*break*/, 3];
            case 2:
                error_2 = _a.sent();
                console.error('Error fetching enrolled students:', error_2);
                res.status(500).json({ error: 'Failed to fetch enrolled students' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Get dropped access numbers
router.get('/dropped-access-numbers', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var droppedNumbers, error_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, prisma.droppedAccessNumber.findMany({
                        orderBy: { droppedAt: 'desc' }
                    })];
            case 1:
                droppedNumbers = _a.sent();
                res.json(droppedNumbers);
                return [3 /*break*/, 3];
            case 2:
                error_3 = _a.sent();
                console.error('Error fetching dropped access numbers:', error_3);
                res.status(500).json({ error: 'Failed to fetch dropped access numbers' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Check fee balance for a student
router.get('/:id/fee-balance', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var studentId, student, feesFullyPaid, error_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                studentId = parseInt(req.params.id);
                return [4 /*yield*/, prisma.student.findUnique({
                        where: { id: studentId },
                        select: {
                            id: true,
                            name: true,
                            accessNumber: true,
                            feeBalance: true,
                            totalFees: true,
                            feesPaid: true
                        }
                    })];
            case 1:
                student = _a.sent();
                if (!student) {
                    return [2 /*return*/, res.status(404).json({ error: 'Student not found' })];
                }
                feesFullyPaid = (student.feeBalance || 0) <= 0;
                res.json({
                    studentId: student.id,
                    studentName: student.name,
                    accessNumber: student.accessNumber,
                    feeBalance: student.feeBalance || 0,
                    totalFees: student.totalFees || 0,
                    feesPaid: student.feesPaid || 0,
                    feesFullyPaid: feesFullyPaid
                });
                return [3 /*break*/, 3];
            case 2:
                error_4 = _a.sent();
                console.error('Error checking fee balance:', error_4);
                res.status(500).json({ error: 'Failed to check fee balance' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Get dropped access numbers by class and stream
router.get('/dropped-access-numbers/:className/:streamName', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var droppedNumbers, activeStudents, activeAccessNumbers_1, availableDroppedNumbers, error_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, prisma.droppedAccessNumber.findMany({
                        where: {
                            className: req.params.className,
                            streamName: req.params.streamName
                        },
                        orderBy: { droppedAt: 'desc' }
                    })];
            case 1:
                droppedNumbers = _a.sent();
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            class: req.params.className,
                            stream: req.params.streamName,
                            status: 'active' // Only filter out if used by truly active students
                        },
                        select: {
                            accessNumber: true
                        }
                    })];
            case 2:
                activeStudents = _a.sent();
                activeAccessNumbers_1 = activeStudents.map(function (s) { return s.accessNumber; });
                availableDroppedNumbers = droppedNumbers.filter(function (dropped) {
                    return !activeAccessNumbers_1.includes(dropped.accessNumber);
                });
                res.json(availableDroppedNumbers);
                return [3 /*break*/, 4];
            case 3:
                error_5 = _a.sent();
                console.error('Error fetching dropped access numbers by class/stream:', error_5);
                res.status(500).json({ error: 'Failed to fetch dropped access numbers' });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
// Remove dropped access number (when it's reused)
router.delete('/dropped-access-numbers/:accessNumber', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var error_6;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, prisma.droppedAccessNumber.deleteMany({
                        where: { accessNumber: req.params.accessNumber }
                    })];
            case 1:
                _a.sent();
                res.json({ message: 'Dropped access number removed successfully' });
                return [3 /*break*/, 3];
            case 2:
                error_6 = _a.sent();
                console.error('Error removing dropped access number:', error_6);
                res.status(500).json({ error: 'Failed to remove dropped access number' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Get student by ID
router.get('/:id', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var student, error_7;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, prisma.student.findUnique({
                        where: { id: parseInt(req.params.id) }
                    })];
            case 1:
                student = _a.sent();
                if (!student) {
                    return [2 /*return*/, res.status(404).json({ error: 'Student not found' })];
                }
                res.json(student);
                return [3 /*break*/, 3];
            case 2:
                error_7 = _a.sent();
                console.error('Error fetching student:', error_7);
                res.status(500).json({ error: 'Failed to fetch student' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Create new student
router.post('/', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, name_1, accessNumber, admissionId, nin, ninType, age, gender, phone, email, className, stream, needsSponsorship, sponsorshipStatus, sponsorshipStory, familyPhoto, passportPhoto, parent_1, parentAddress, parentOccupation, conductNotes, 
    // New sponsorship fields
    classCompletion, careerAspiration, finalClassName, finalAccessNumber, getClassCode, classCode, streamCode, existingStudents, usedNumbers, nextNumber, existingActiveStudent, oldReAdmittedStudent, finalAdmissionId, getClassCode, classCode, now, currentYear, getMonthLetter, monthLetter, yearStudents, nextNumber, existingStudent, parentInfo, studentData, student, error_8, err;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _d.trys.push([0, 18, , 19]);
                _a = req.body, name_1 = _a.name, accessNumber = _a.accessNumber, admissionId = _a.admissionId, nin = _a.nin, ninType = _a.ninType, age = _a.age, gender = _a.gender, phone = _a.phone, email = _a.email, className = _a.class, stream = _a.stream, needsSponsorship = _a.needsSponsorship, sponsorshipStatus = _a.sponsorshipStatus, sponsorshipStory = _a.sponsorshipStory, familyPhoto = _a.familyPhoto, passportPhoto = _a.passportPhoto, parent_1 = _a.parent, parentAddress = _a.parentAddress, parentOccupation = _a.parentOccupation, conductNotes = _a.conductNotes, classCompletion = _a.classCompletion, careerAspiration = _a.careerAspiration;
                // Validate required fields
                if (!name_1) {
                    return [2 /*return*/, res.status(400).json({ error: 'Name is required' })];
                }
                finalClassName = className || req.body.class;
                if (!age || age <= 0) {
                    return [2 /*return*/, res.status(400).json({ error: 'Valid age is required' })];
                }
                if (!finalClassName) {
                    return [2 /*return*/, res.status(400).json({ error: 'Class is required' })];
                }
                if (!stream) {
                    return [2 /*return*/, res.status(400).json({ error: 'Stream is required' })];
                }
                finalAccessNumber = accessNumber;
                if (!!finalAccessNumber) return [3 /*break*/, 3];
                if (!(finalAccessNumber === 'None' || req.body.isNotEnrolled === true || req.body.admittedBy === 'overseer')) return [3 /*break*/, 1];
                finalAccessNumber = 'None';
                return [3 /*break*/, 3];
            case 1:
                getClassCode = function (className) {
                    switch (className) {
                        case 'Senior 1': return 'A';
                        case 'Senior 2': return 'B';
                        case 'Senior 3': return 'C';
                        case 'Senior 4': return 'D';
                        default: return 'X';
                    }
                };
                classCode = getClassCode(finalClassName);
                streamCode = stream ? stream.charAt(0).toUpperCase() : 'X';
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            class: finalClassName,
                            stream: stream
                        }
                    })];
            case 2:
                existingStudents = _d.sent();
                usedNumbers = existingStudents.map(function (s) {
                    var _a;
                    var match = (_a = s.accessNumber) === null || _a === void 0 ? void 0 : _a.match(/\d{4}$/);
                    return match ? parseInt(match[0], 10) : 0;
                });
                nextNumber = 1;
                while (usedNumbers.includes(nextNumber)) {
                    nextNumber++;
                }
                finalAccessNumber = "".concat(classCode).concat(streamCode).concat(String(nextNumber).padStart(4, '0'));
                _d.label = 3;
            case 3:
                if (!(finalAccessNumber !== 'None')) return [3 /*break*/, 5];
                return [4 /*yield*/, prisma.student.findFirst({
                        where: {
                            accessNumber: finalAccessNumber,
                            status: 'active'
                        }
                    })];
            case 4:
                existingActiveStudent = _d.sent();
                if (existingActiveStudent) {
                    return [2 /*return*/, res.status(400).json({ error: 'Access number already exists' })];
                }
                return [3 /*break*/, 6];
            case 5:
                // For "None" access numbers, we don't need to check uniqueness
                // Multiple students can have "None" as access number
                console.log('✅ Allowing multiple students with accessNumber: "None"');
                _d.label = 6;
            case 6:
                if (!(req.body.wasDroppedNumberChosen && finalAccessNumber)) return [3 /*break*/, 9];
                return [4 /*yield*/, prisma.student.findFirst({
                        where: {
                            accessNumber: finalAccessNumber,
                            status: 're-admitted'
                        }
                    })];
            case 7:
                oldReAdmittedStudent = _d.sent();
                if (!oldReAdmittedStudent) return [3 /*break*/, 9];
                return [4 /*yield*/, prisma.student.delete({
                        where: { id: oldReAdmittedStudent.id }
                    })];
            case 8:
                _d.sent();
                console.log("\uD83D\uDDD1\uFE0F Deleted old re-admitted student record: ".concat(oldReAdmittedStudent.name, " (").concat(finalAccessNumber, ")"));
                _d.label = 9;
            case 9:
                finalAdmissionId = admissionId;
                if (!!finalAdmissionId) return [3 /*break*/, 12];
                if (!(req.body.admittedBy === 'overseer')) return [3 /*break*/, 10];
                finalAdmissionId = null;
                return [3 /*break*/, 12];
            case 10:
                getClassCode = function (className) {
                    switch (className) {
                        case 'Senior 1': return 'A';
                        case 'Senior 2': return 'B';
                        case 'Senior 3': return 'C';
                        case 'Senior 4': return 'D';
                        default: return 'X';
                    }
                };
                classCode = getClassCode(finalClassName);
                now = new Date();
                currentYear = now.getFullYear().toString().slice(-2);
                getMonthLetter = function (month) {
                    switch (month) {
                        case 1: return 'J'; // January
                        case 2: return 'F'; // February
                        case 3: return 'M'; // March
                        case 4: return 'A'; // April
                        case 5: return 'M'; // May
                        case 6: return 'J'; // June
                        case 7: return 'J'; // July
                        case 8: return 'A'; // August
                        case 9: return 'S'; // September
                        case 10: return 'O'; // October
                        case 11: return 'N'; // November
                        case 12: return 'D'; // December
                        default: return 'X';
                    }
                };
                monthLetter = getMonthLetter(now.getMonth() + 1);
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            admissionId: {
                                startsWith: "".concat(monthLetter).concat(currentYear)
                            }
                        },
                        orderBy: {
                            createdAt: 'asc'
                        }
                    })];
            case 11:
                yearStudents = _d.sent();
                nextNumber = yearStudents.length + 1;
                finalAdmissionId = "".concat(monthLetter).concat(currentYear).concat(classCode).concat(String(nextNumber).padStart(2, '0'));
                _d.label = 12;
            case 12:
                if (!finalAdmissionId) return [3 /*break*/, 14];
                return [4 /*yield*/, prisma.student.findFirst({
                        where: { admissionId: finalAdmissionId }
                    })];
            case 13:
                existingStudent = _d.sent();
                if (existingStudent) {
                    return [2 /*return*/, res.status(400).json({
                            error: 'Admission ID already exists',
                            details: "Admission ID ".concat(finalAdmissionId, " is already in use by student: ").concat(existingStudent.name)
                        })];
                }
                _d.label = 14;
            case 14:
                parentInfo = parent_1 || {};
                studentData = {
                    name: name_1,
                    accessNumber: finalAccessNumber,
                    admissionId: finalAdmissionId,
                    nin: nin || '',
                    ninType: ninType || 'NIN',
                    age: age ? parseInt(age) : 0,
                    dateOfBirth: req.body.dateOfBirth || '',
                    gender: gender || '',
                    phone: phone || '',
                    phoneCountryCode: req.body.phoneCountryCode || 'UG',
                    email: email || '',
                    class: finalClassName,
                    stream: stream,
                    needsSponsorship: needsSponsorship || false,
                    sponsorshipStatus: sponsorshipStatus || (req.body.admittedBy === 'overseer' ? 'pending' : 'awaiting'),
                    sponsorshipStory: sponsorshipStory || '',
                    photo: req.body.photo || '',
                    familyPhoto: familyPhoto || '',
                    passportPhoto: passportPhoto || '',
                    // Parent information (flattened)
                    parentName: parentInfo.name || parentAddress || '',
                    parentNin: parentInfo.nin || '',
                    parentNinType: parentInfo.ninType || 'NIN',
                    parentPhone: parentInfo.phone || '',
                    parentPhoneCountryCode: parentInfo.phoneCountryCode || 'UG',
                    parentEmail: parentInfo.email || '',
                    parentAddress: parentInfo.address || parentAddress || '',
                    parentOccupation: parentInfo.occupation || parentOccupation || '',
                    parentStory: parentInfo.story || '',
                    parentAge: parentInfo.age ? parseInt(parentInfo.age) : null,
                    parentFamilySize: parentInfo.familySize ? parseInt(parentInfo.familySize) : null,
                    parentRelationship: parentInfo.relationship || '',
                    conductNotes: conductNotes || null,
                    // New fields
                    classCompletion: classCompletion || '',
                    careerAspiration: careerAspiration || '',
                    storyLocked: false,
                    status: 'active',
                    // Personal Information Fields
                    address: req.body.address || '',
                    hobbies: req.body.hobbies || '',
                    dreams: req.body.dreams || '',
                    aspirations: req.body.aspirations || '',
                    medicalCondition: req.body.medicalCondition || '',
                    // Admission tracking
                    admittedBy: req.body.admittedBy || 'admin',
                    createdAt: new Date(),
                    updatedAt: new Date()
                };
                console.log('📝 Creating student with data:', {
                    name: studentData.name,
                    class: studentData.class,
                    stream: studentData.stream,
                    accessNumber: studentData.accessNumber,
                    admissionId: studentData.admissionId,
                    sponsorshipStatus: studentData.sponsorshipStatus,
                    admittedBy: studentData.admittedBy
                });
                console.log('🔍 DEBUG - Request body sponsorshipStatus:', req.body.sponsorshipStatus);
                console.log('🔍 DEBUG - Request body admittedBy:', req.body.admittedBy);
                return [4 /*yield*/, prisma.student.create({
                        data: studentData
                    })];
            case 15:
                student = _d.sent();
                if (!(req.body.wasDroppedNumberChosen && finalAccessNumber)) return [3 /*break*/, 17];
                // This means a dropped number was chosen, remove it from dropped list
                return [4 /*yield*/, prisma.droppedAccessNumber.deleteMany({
                        where: { accessNumber: finalAccessNumber }
                    })];
            case 16:
                // This means a dropped number was chosen, remove it from dropped list
                _d.sent();
                console.log("\uD83D\uDDD1\uFE0F  Removed ".concat(finalAccessNumber, " from dropped access numbers (now in use)"));
                _d.label = 17;
            case 17:
                console.log('✅ Student created successfully:', {
                    id: student.id,
                    name: student.name,
                    accessNumber: student.accessNumber,
                    admissionId: student.admissionId
                });
                res.status(201).json(student);
                return [3 /*break*/, 19];
            case 18:
                error_8 = _d.sent();
                console.error('Error creating student:', error_8);
                err = error_8;
                // Handle specific Prisma errors
                if (err.code === 'P2002') {
                    return [2 /*return*/, res.status(400).json({
                            error: 'Duplicate entry',
                            details: "A student with this ".concat(((_c = (_b = err.meta) === null || _b === void 0 ? void 0 : _b.target) === null || _c === void 0 ? void 0 : _c.join(', ')) || 'information', " already exists")
                        })];
                }
                if (err.code === 'P2003') {
                    return [2 /*return*/, res.status(400).json({
                            error: 'Foreign key constraint failed',
                            details: 'Referenced record does not exist'
                        })];
                }
                res.status(500).json({
                    error: 'Failed to create student',
                    details: (err === null || err === void 0 ? void 0 : err.message) || 'Unknown error occurred',
                    code: err === null || err === void 0 ? void 0 : err.code,
                    meta: err === null || err === void 0 ? void 0 : err.meta
                });
                return [3 /*break*/, 19];
            case 19: return [2 /*return*/];
        }
    });
}); });
// Update student
router.put('/:id', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, name_2, accessNumber, admissionId, nin, ninType, age, gender, phone, email, className, stream, needsSponsorship, sponsorshipStatus, sponsorshipStory, photo, familyPhoto, passportPhoto, parentAddress, parentOccupation, conductNotes, status_1, flagReason, flagComment, 
    // Personal Information Fields
    dateOfBirth, address, hobbies, dreams, aspirations, medicalCondition, 
    // Parent Information Fields
    parentAge, parentFamilySize, parentRelationship, 
    // New sponsorship fields
    classCompletion, careerAspiration, 
    // New: handle photo file uploads
    photoFile, familyPhotoFile, passportPhotoFile, updateData, allowedTypes, fileExtension, familyPhotoFileName, uploadsDir, filePath, base64Data, buffer, allowedTypes, fileExtension, passportPhotoFileName, uploadsDir, filePath, base64Data, buffer, allowedTypes, fileExtension, photoFileName, uploadsDir, filePath, base64Data, buffer, student, response, error_9;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = req.body, name_2 = _a.name, accessNumber = _a.accessNumber, admissionId = _a.admissionId, nin = _a.nin, ninType = _a.ninType, age = _a.age, gender = _a.gender, phone = _a.phone, email = _a.email, className = _a.class, stream = _a.stream, needsSponsorship = _a.needsSponsorship, sponsorshipStatus = _a.sponsorshipStatus, sponsorshipStory = _a.sponsorshipStory, photo = _a.photo, familyPhoto = _a.familyPhoto, passportPhoto = _a.passportPhoto, parentAddress = _a.parentAddress, parentOccupation = _a.parentOccupation, conductNotes = _a.conductNotes, status_1 = _a.status, flagReason = _a.flagReason, flagComment = _a.flagComment, dateOfBirth = _a.dateOfBirth, address = _a.address, hobbies = _a.hobbies, dreams = _a.dreams, aspirations = _a.aspirations, medicalCondition = _a.medicalCondition, parentAge = _a.parentAge, parentFamilySize = _a.parentFamilySize, parentRelationship = _a.parentRelationship, classCompletion = _a.classCompletion, careerAspiration = _a.careerAspiration, photoFile = _a.photoFile, familyPhotoFile = _a.familyPhotoFile, passportPhotoFile = _a.passportPhotoFile;
                updateData = {
                    updatedAt: new Date()
                };
                // Handle family photo upload if provided
                if (familyPhotoFile && familyPhotoFile.fileData && familyPhotoFile.fileType) {
                    try {
                        allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
                        if (!allowedTypes.includes(familyPhotoFile.fileType)) {
                            return [2 /*return*/, res.status(400).json({ error: 'Invalid family photo file type. Only images are allowed.' })];
                        }
                        fileExtension = familyPhotoFile.fileType.split('/')[1] || 'jpg';
                        familyPhotoFileName = "family_".concat(req.params.id, "_").concat(Date.now(), ".").concat(fileExtension);
                        uploadsDir = path.join(__dirname, '../../uploads');
                        filePath = path.join(uploadsDir, familyPhotoFileName);
                        // Ensure uploads directory exists
                        if (!require('fs').existsSync(uploadsDir)) {
                            require('fs').mkdirSync(uploadsDir, { recursive: true });
                        }
                        base64Data = familyPhotoFile.fileData.replace(/^data:.*?;base64,/, '');
                        buffer = Buffer.from(base64Data, 'base64');
                        require('fs').writeFileSync(filePath, buffer);
                        // Add family photo filename to update data
                        updateData.familyPhoto = familyPhotoFileName;
                        console.log('Family photo uploaded:', familyPhotoFileName);
                    }
                    catch (photoError) {
                        console.error('Error uploading family photo:', photoError);
                        return [2 /*return*/, res.status(500).json({ error: 'Failed to upload family photo' })];
                    }
                }
                else if (familyPhoto !== undefined) {
                    // If no file upload but text field provided, use the text value
                    // Use !== undefined to allow empty strings to be set
                    updateData.familyPhoto = familyPhoto;
                }
                // Handle passport photo upload if provided
                if (passportPhotoFile && passportPhotoFile.fileData && passportPhotoFile.fileType) {
                    try {
                        allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
                        if (!allowedTypes.includes(passportPhotoFile.fileType)) {
                            return [2 /*return*/, res.status(400).json({ error: 'Invalid passport photo file type. Only images are allowed.' })];
                        }
                        fileExtension = passportPhotoFile.fileType.split('/')[1] || 'jpg';
                        passportPhotoFileName = "passport_".concat(req.params.id, "_").concat(Date.now(), ".").concat(fileExtension);
                        uploadsDir = path.join(__dirname, '../../uploads');
                        filePath = path.join(uploadsDir, passportPhotoFileName);
                        // Ensure uploads directory exists
                        if (!require('fs').existsSync(uploadsDir)) {
                            require('fs').mkdirSync(uploadsDir, { recursive: true });
                        }
                        base64Data = passportPhotoFile.fileData.replace(/^data:.*?;base64,/, '');
                        buffer = Buffer.from(base64Data, 'base64');
                        require('fs').writeFileSync(filePath, buffer);
                        // Add passport photo filename to update data
                        updateData.passportPhoto = passportPhotoFileName;
                        console.log('Passport photo uploaded:', passportPhotoFileName);
                    }
                    catch (photoError) {
                        console.error('Error uploading passport photo:', photoError);
                        return [2 /*return*/, res.status(500).json({ error: 'Failed to upload passport photo' })];
                    }
                }
                else if (passportPhoto !== undefined) {
                    // If no file upload but text field provided, use the text value
                    // Use !== undefined to allow empty strings to be set
                    updateData.passportPhoto = passportPhoto;
                }
                // Handle profile photo upload if provided
                if (photoFile && photoFile.fileData && photoFile.fileType) {
                    try {
                        allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
                        if (!allowedTypes.includes(photoFile.fileType)) {
                            return [2 /*return*/, res.status(400).json({ error: 'Invalid profile photo file type. Only images are allowed.' })];
                        }
                        fileExtension = photoFile.fileType.split('/')[1] || 'jpg';
                        photoFileName = "profile_".concat(req.params.id, "_").concat(Date.now(), ".").concat(fileExtension);
                        uploadsDir = path.join(__dirname, '../../uploads');
                        filePath = path.join(uploadsDir, photoFileName);
                        // Ensure uploads directory exists
                        if (!require('fs').existsSync(uploadsDir)) {
                            require('fs').mkdirSync(uploadsDir, { recursive: true });
                        }
                        base64Data = photoFile.fileData.replace(/^data:.*?;base64,/, '');
                        buffer = Buffer.from(base64Data, 'base64');
                        require('fs').writeFileSync(filePath, buffer);
                        // Add profile photo filename to update data
                        updateData.photo = photoFileName;
                        console.log('Profile photo uploaded:', photoFileName);
                    }
                    catch (photoError) {
                        console.error('Error uploading profile photo:', photoError);
                        return [2 /*return*/, res.status(500).json({ error: 'Failed to upload profile photo' })];
                    }
                }
                else if (photo !== undefined) {
                    // If no file upload but text field provided, use the text value
                    // Use !== undefined to allow empty strings to be set
                    updateData.photo = photo;
                }
                // Add other fields if provided
                if (name_2)
                    updateData.name = name_2;
                if (accessNumber)
                    updateData.accessNumber = accessNumber;
                if (admissionId)
                    updateData.admissionId = admissionId;
                if (nin)
                    updateData.nin = nin;
                if (ninType)
                    updateData.ninType = ninType;
                if (age)
                    updateData.age = parseInt(age);
                if (dateOfBirth !== undefined)
                    updateData.dateOfBirth = dateOfBirth;
                if (gender)
                    updateData.gender = gender;
                if (phone)
                    updateData.phone = phone;
                if (email)
                    updateData.email = email;
                if (className)
                    updateData.class = className;
                if (stream)
                    updateData.stream = stream;
                if (needsSponsorship !== undefined)
                    updateData.needsSponsorship = needsSponsorship;
                if (sponsorshipStatus !== undefined)
                    updateData.sponsorshipStatus = sponsorshipStatus;
                if (sponsorshipStory)
                    updateData.sponsorshipStory = sponsorshipStory;
                if (parentAddress)
                    updateData.parentAddress = parentAddress;
                if (parentOccupation)
                    updateData.parentOccupation = parentOccupation;
                if (conductNotes)
                    updateData.conductNotes = conductNotes;
                if (status_1)
                    updateData.status = status_1;
                if (flagReason)
                    updateData.flagReason = flagReason;
                if (flagComment)
                    updateData.flagComment = flagComment;
                // Parent Information Fields
                if (parentAge !== undefined)
                    updateData.parentAge = parentAge ? parseInt(parentAge) : null;
                if (parentFamilySize !== undefined)
                    updateData.parentFamilySize = parentFamilySize ? parseInt(parentFamilySize) : null;
                if (parentRelationship !== undefined)
                    updateData.parentRelationship = parentRelationship;
                // New fields
                if (classCompletion !== undefined)
                    updateData.classCompletion = classCompletion;
                if (careerAspiration !== undefined)
                    updateData.careerAspiration = careerAspiration;
                // Personal Information Fields
                if (address !== undefined)
                    updateData.address = address;
                if (hobbies !== undefined)
                    updateData.hobbies = hobbies;
                if (dreams !== undefined)
                    updateData.dreams = dreams;
                if (aspirations !== undefined)
                    updateData.aspirations = aspirations;
                if (medicalCondition !== undefined)
                    updateData.medicalCondition = medicalCondition;
                // Admission tracking
                if (req.body.admittedBy !== undefined)
                    updateData.admittedBy = req.body.admittedBy;
                return [4 /*yield*/, prisma.student.update({
                        where: { id: parseInt(req.params.id) },
                        data: updateData
                    })];
            case 1:
                student = _b.sent();
                response = __assign(__assign({}, student), { familyPhotoUploaded: !!updateData.familyPhoto && updateData.familyPhoto !== familyPhoto, passportPhotoUploaded: !!updateData.passportPhoto && updateData.passportPhoto !== passportPhoto, familyPhotoUrl: updateData.familyPhoto ? "/photos/".concat(updateData.familyPhoto) : null, passportPhotoUrl: updateData.passportPhoto ? "/photos/".concat(updateData.passportPhoto) : null });
                res.json(response);
                return [3 /*break*/, 3];
            case 2:
                error_9 = _b.sent();
                console.error('Error updating student:', error_9);
                res.status(500).json({ error: 'Failed to update student' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Delete student
router.delete('/:id', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var student, otherStudentsInStream, error_10;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 7, , 8]);
                return [4 /*yield*/, prisma.student.findUnique({
                        where: { id: parseInt(req.params.id) },
                        select: {
                            accessNumber: true,
                            admissionId: true,
                            name: true,
                            class: true,
                            stream: true
                        }
                    })];
            case 1:
                student = _a.sent();
                if (!student) {
                    return [2 /*return*/, res.status(404).json({ error: 'Student not found' })];
                }
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            class: student.class,
                            stream: student.stream,
                            id: {
                                not: parseInt(req.params.id)
                            }
                        }
                    })];
            case 2:
                otherStudentsInStream = _a.sent();
                if (!(otherStudentsInStream.length > 0)) return [3 /*break*/, 4];
                return [4 /*yield*/, prisma.droppedAccessNumber.create({
                        data: {
                            accessNumber: student.accessNumber,
                            admissionId: student.admissionId,
                            studentName: student.name,
                            className: student.class,
                            streamName: student.stream,
                            reason: 'deleted'
                        }
                    })];
            case 3:
                _a.sent();
                console.log("\u2705 Added ".concat(student.accessNumber, " to dropped list (not last in stream)"));
                return [3 /*break*/, 5];
            case 4:
                console.log("\u2705 ".concat(student.accessNumber, " goes back to main pool (last in stream)"));
                _a.label = 5;
            case 5: 
            // Now delete the original student
            return [4 /*yield*/, prisma.student.delete({
                    where: { id: parseInt(req.params.id) }
                })];
            case 6:
                // Now delete the original student
                _a.sent();
                res.json({
                    message: 'Student deleted successfully',
                    droppedAccessNumber: student.accessNumber
                });
                return [3 /*break*/, 8];
            case 7:
                error_10 = _a.sent();
                console.error('Error deleting student:', error_10);
                res.status(500).json({ error: 'Failed to delete student' });
                return [3 /*break*/, 8];
            case 8: return [2 /*return*/];
        }
    });
}); });
;
// Delete all students by class and stream (clears everything including dropped access numbers)
router.delete('/class/:className/stream/:streamName', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, className, streamName, studentsToDelete, deletedDropped, error_11;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 4, , 5]);
                _a = req.params, className = _a.className, streamName = _a.streamName;
                console.log("\uD83D\uDDD1\uFE0F Deleting all students from ".concat(className, " ").concat(streamName, "..."));
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            class: className,
                            stream: streamName
                        },
                        select: {
                            id: true,
                            accessNumber: true,
                            name: true
                        }
                    })];
            case 1:
                studentsToDelete = _b.sent();
                console.log("\uD83D\uDCCA Found ".concat(studentsToDelete.length, " students to delete"));
                studentsToDelete.forEach(function (s) { return console.log("   ".concat(s.accessNumber, " - ").concat(s.name)); });
                // Delete all students in this class/stream
                return [4 /*yield*/, prisma.student.deleteMany({
                        where: {
                            class: className,
                            stream: streamName
                        }
                    })];
            case 2:
                // Delete all students in this class/stream
                _b.sent();
                return [4 /*yield*/, prisma.droppedAccessNumber.deleteMany({
                        where: {
                            className: className,
                            streamName: streamName
                        }
                    })];
            case 3:
                deletedDropped = _b.sent();
                console.log("\u2705 Deleted ".concat(studentsToDelete.length, " students and ").concat(deletedDropped.count, " dropped access numbers"));
                res.json({
                    message: "All students and dropped access numbers cleared for ".concat(className, " ").concat(streamName),
                    deletedStudents: studentsToDelete.length,
                    deletedDroppedAccessNumbers: deletedDropped.count
                });
                return [3 /*break*/, 5];
            case 4:
                error_11 = _b.sent();
                console.error('Error deleting students by class/stream:', error_11);
                res.status(500).json({ error: 'Failed to delete students by class/stream' });
                return [3 /*break*/, 5];
            case 5: return [2 /*return*/];
        }
    });
}); });
// Get students by class and stream
router.get('/class/:className/stream/:streamName', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var students, error_12;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            class: req.params.className,
                            stream: req.params.streamName,
                            status: 'active'
                        },
                        orderBy: { name: 'asc' }
                    })];
            case 1:
                students = _a.sent();
                res.json(students);
                return [3 /*break*/, 3];
            case 2:
                error_12 = _a.sent();
                console.error('Error fetching students by class/stream:', error_12);
                res.status(500).json({ error: 'Failed to fetch students' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Flag student (triggers following logic)
router.patch('/:id/flag', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, status_2, flagComment, currentStudent, otherStudentsInStream, updatedStudent, error_13;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 7, , 8]);
                _a = req.body, status_2 = _a.status, flagComment = _a.flagComment;
                return [4 /*yield*/, prisma.student.findUnique({
                        where: { id: parseInt(req.params.id) },
                        select: {
                            accessNumber: true,
                            class: true,
                            stream: true,
                            name: true,
                            admissionId: true
                        }
                    })];
            case 1:
                currentStudent = _b.sent();
                if (!currentStudent) {
                    return [2 /*return*/, res.status(404).json({ error: 'Student not found' })];
                }
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            class: currentStudent.class,
                            stream: currentStudent.stream,
                            status: 'active',
                            id: {
                                not: parseInt(req.params.id)
                            }
                        }
                    })];
            case 2:
                otherStudentsInStream = _b.sent();
                if (!(otherStudentsInStream.length > 0)) return [3 /*break*/, 4];
                return [4 /*yield*/, prisma.droppedAccessNumber.create({
                        data: {
                            accessNumber: currentStudent.accessNumber,
                            admissionId: currentStudent.admissionId,
                            studentName: currentStudent.name,
                            className: currentStudent.class,
                            streamName: currentStudent.stream,
                            reason: "flagged_as_".concat(status_2)
                        }
                    })];
            case 3:
                _b.sent();
                console.log("\u2705 Added ".concat(currentStudent.accessNumber, " to dropped list (not last in stream)"));
                return [3 /*break*/, 5];
            case 4:
                console.log("\u2705 ".concat(currentStudent.accessNumber, " goes back to main pool (last in stream)"));
                _b.label = 5;
            case 5: return [4 /*yield*/, prisma.student.update({
                    where: { id: parseInt(req.params.id) },
                    data: {
                        status: status_2,
                        flagComment: flagComment
                    }
                })];
            case 6:
                updatedStudent = _b.sent();
                res.json({
                    message: 'Student flagged successfully',
                    updatedStudent: updatedStudent
                });
                return [3 /*break*/, 8];
            case 7:
                error_13 = _b.sent();
                console.error('Error flagging student:', error_13);
                res.status(500).json({ error: 'Failed to flag student' });
                return [3 /*break*/, 8];
            case 8: return [2 /*return*/];
        }
    });
}); });
// Move student to different class/stream (triggers following logic)
router.patch('/:id/move', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, newClass, newStream, currentStudent, otherStudentsInOldStream, getClassCode, classCode, streamCode, existingStudents, usedNumbers, nextNumber, newAccessNumber, updatedStudent, error_14;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 8, , 9]);
                _a = req.body, newClass = _a.newClass, newStream = _a.newStream;
                return [4 /*yield*/, prisma.student.findUnique({
                        where: { id: parseInt(req.params.id) },
                        select: {
                            accessNumber: true,
                            class: true,
                            stream: true,
                            name: true,
                            admissionId: true
                        }
                    })];
            case 1:
                currentStudent = _b.sent();
                if (!currentStudent) {
                    return [2 /*return*/, res.status(404).json({ error: 'Student not found' })];
                }
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            class: currentStudent.class,
                            stream: currentStudent.stream,
                            status: 'active',
                            id: {
                                not: parseInt(req.params.id)
                            }
                        }
                    })];
            case 2:
                otherStudentsInOldStream = _b.sent();
                if (!(otherStudentsInOldStream.length > 0)) return [3 /*break*/, 4];
                return [4 /*yield*/, prisma.droppedAccessNumber.create({
                        data: {
                            accessNumber: currentStudent.accessNumber,
                            admissionId: currentStudent.admissionId,
                            studentName: currentStudent.name,
                            className: currentStudent.class,
                            streamName: currentStudent.stream,
                            reason: 'moved_to_different_stream'
                        }
                    })];
            case 3:
                _b.sent();
                console.log("\u2705 Added ".concat(currentStudent.accessNumber, " to dropped list (not last in old stream)"));
                return [3 /*break*/, 5];
            case 4:
                console.log("\u2705 ".concat(currentStudent.accessNumber, " goes back to main pool (last in old stream)"));
                _b.label = 5;
            case 5:
                getClassCode = function (className) {
                    switch (className) {
                        case 'Senior 1': return 'A';
                        case 'Senior 2': return 'B';
                        case 'Senior 3': return 'C';
                        case 'Senior 4': return 'D';
                        default: return 'X';
                    }
                };
                classCode = getClassCode(newClass);
                streamCode = newStream ? newStream.charAt(0).toUpperCase() : 'X';
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            class: newClass,
                            stream: newStream,
                            status: {
                                not: 'left' // Include all students except those who have left
                            }
                        }
                    })];
            case 6:
                existingStudents = _b.sent();
                usedNumbers = existingStudents.map(function (s) {
                    var _a;
                    var match = (_a = s.accessNumber) === null || _a === void 0 ? void 0 : _a.match(/\d{4}$/);
                    return match ? parseInt(match[0], 10) : 0;
                });
                nextNumber = 1;
                while (usedNumbers.includes(nextNumber)) {
                    nextNumber++;
                }
                newAccessNumber = "".concat(classCode).concat(streamCode).concat(String(nextNumber).padStart(4, '0'));
                return [4 /*yield*/, prisma.student.update({
                        where: { id: parseInt(req.params.id) },
                        data: {
                            class: newClass,
                            stream: newStream,
                            accessNumber: newAccessNumber
                        }
                    })];
            case 7:
                updatedStudent = _b.sent();
                res.json({
                    message: 'Student moved successfully',
                    updatedStudent: updatedStudent,
                    newAccessNumber: newAccessNumber,
                    oldAccessNumber: currentStudent.accessNumber
                });
                return [3 /*break*/, 9];
            case 8:
                error_14 = _b.sent();
                console.error('Error moving student:', error_14);
                res.status(500).json({ error: 'Failed to move student' });
                return [3 /*break*/, 9];
            case 9: return [2 /*return*/];
        }
    });
}); });
// Get active students only
router.get('/active/all', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var students, error_15;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, prisma.student.findMany({
                        where: { status: 'active' },
                        orderBy: { name: 'asc' }
                    })];
            case 1:
                students = _a.sent();
                res.json(students);
                return [3 /*break*/, 3];
            case 2:
                error_15 = _a.sent();
                console.error('Error fetching active students:', error_15);
                res.status(500).json({ error: 'Failed to fetch active students' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Get flagged students
router.get('/flagged/all', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var students, error_16;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            NOT: { status: 'active' }
                        },
                        orderBy: { updatedAt: 'desc' }
                    })];
            case 1:
                students = _a.sent();
                res.json(students);
                return [3 /*break*/, 3];
            case 2:
                error_16 = _a.sent();
                console.error('Error fetching flagged students:', error_16);
                res.status(500).json({ error: 'Failed to fetch flagged students' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Enroll sponsored student (Admin only)
router.post('/:id/enroll', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, className, stream, accessNumber, existingStudent, student, error_17;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 3, , 4]);
                _a = req.body, className = _a.class, stream = _a.stream, accessNumber = _a.accessNumber;
                // Validate required fields
                if (!className || !stream || !accessNumber) {
                    return [2 /*return*/, res.status(400).json({ error: 'Class, stream, and access number are required' })];
                }
                return [4 /*yield*/, prisma.student.findFirst({
                        where: { accessNumber: accessNumber }
                    })];
            case 1:
                existingStudent = _b.sent();
                if (existingStudent && existingStudent.id !== parseInt(req.params.id)) {
                    return [2 /*return*/, res.status(400).json({ error: 'Access number already exists' })];
                }
                return [4 /*yield*/, prisma.student.update({
                        where: { id: parseInt(req.params.id) },
                        data: {
                            class: className,
                            stream: stream,
                            accessNumber: accessNumber,
                            updatedAt: new Date()
                        }
                    })];
            case 2:
                student = _b.sent();
                res.json(student);
                return [3 /*break*/, 4];
            case 3:
                error_17 = _b.sent();
                console.error('Error enrolling student:', error_17);
                res.status(500).json({ error: 'Failed to enroll student' });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
// Get sponsored students needing enrollment
router.get('/sponsored/needing-enrollment', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var students, error_18;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            sponsorshipStatus: 'sponsored',
                            OR: [
                                { class: '' },
                                { class: '' }
                            ]
                        },
                        orderBy: { createdAt: 'desc' }
                    })];
            case 1:
                students = _a.sent();
                res.json(students);
                return [3 /*break*/, 3];
            case 2:
                error_18 = _a.sent();
                console.error('Error fetching sponsored students needing enrollment:', error_18);
                res.status(500).json({ error: 'Failed to fetch students' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// Enroll sponsored student from sponsorship system
router.post('/enroll-sponsored', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, studentId, className, stream, accessNumber, existingStudent, student, error_19;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 3, , 4]);
                _a = req.body, studentId = _a.studentId, className = _a.class, stream = _a.stream, accessNumber = _a.accessNumber;
                // Validate required fields
                if (!studentId || !className || !stream || !accessNumber) {
                    return [2 /*return*/, res.status(400).json({ error: 'Student ID, class, stream, and access number are required' })];
                }
                return [4 /*yield*/, prisma.student.findFirst({
                        where: { accessNumber: accessNumber }
                    })];
            case 1:
                existingStudent = _b.sent();
                if (existingStudent && existingStudent.id !== studentId) {
                    return [2 /*return*/, res.status(400).json({ error: 'Access number already exists' })];
                }
                return [4 /*yield*/, prisma.student.update({
                        where: { id: studentId },
                        data: {
                            class: className,
                            stream: stream,
                            accessNumber: accessNumber,
                            status: 'active', // Set status to active
                            updatedAt: new Date()
                        }
                    })];
            case 2:
                student = _b.sent();
                res.json(student);
                return [3 /*break*/, 4];
            case 3:
                error_19 = _b.sent();
                console.error('Error enrolling sponsored student:', error_19);
                res.status(500).json({ error: 'Failed to enroll sponsored student' });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
// Add conduct note to student
router.post('/:id/conduct-notes', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, content, type, author, studentId_1, validTypes, student_1, newNote_1, existingNotes, updatedNotes_1, updatedStudent, error_20;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 3, , 4]);
                _a = req.body, content = _a.content, type = _a.type, author = _a.author;
                studentId_1 = parseInt(req.params.id);
                // Validate required fields
                if (!content || !type || !author) {
                    return [2 /*return*/, res.status(400).json({ error: 'Content, type, and author are required' })];
                }
                // Validate content length
                if (content.trim().length < 5) {
                    return [2 /*return*/, res.status(400).json({ error: 'Conduct note content must be at least 5 characters long' })];
                }
                validTypes = ['positive', 'negative', 'neutral', 'achievement', 'behavior'];
                if (!validTypes.includes(type)) {
                    return [2 /*return*/, res.status(400).json({ error: 'Invalid conduct note type' })];
                }
                return [4 /*yield*/, prisma.student.findUnique({
                        where: { id: studentId_1 }
                    })];
            case 1:
                student_1 = _b.sent();
                if (!student_1) {
                    return [2 /*return*/, res.status(404).json({ error: 'Student not found' })];
                }
                newNote_1 = {
                    id: Date.now().toString() + '_' + Math.random().toString(36).substr(2, 9),
                    date: new Date(),
                    author: author.trim(),
                    content: content.trim(),
                    type: type,
                    timestamp: Date.now(),
                    version: 1,
                    permanent: true // Explicitly mark as permanent
                };
                existingNotes = student_1.conductNotes ? JSON.parse(student_1.conductNotes) : [];
                // Validate that we don't exceed reasonable limits
                if (existingNotes.length >= 1000) {
                    return [2 /*return*/, res.status(400).json({ error: 'Maximum number of conduct notes reached (1000)' })];
                }
                updatedNotes_1 = __spreadArray(__spreadArray([], existingNotes, true), [newNote_1], false);
                return [4 /*yield*/, prisma.$transaction(function (tx) { return __awaiter(void 0, void 0, void 0, function () {
                        var result;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, tx.student.update({
                                        where: { id: studentId_1 },
                                        data: {
                                            conductNotes: updatedNotes_1,
                                            updatedAt: new Date()
                                        }
                                    })];
                                case 1:
                                    result = _a.sent();
                                    // Log the conduct note creation for audit purposes
                                    console.log("\uD83D\uDCDD PERMANENT CONDUCT NOTE CREATED:", {
                                        studentId: studentId_1,
                                        studentName: student_1.name,
                                        noteId: newNote_1.id,
                                        author: newNote_1.author,
                                        type: newNote_1.type,
                                        timestamp: newNote_1.timestamp,
                                        contentLength: newNote_1.content.length
                                    });
                                    return [2 /*return*/, result];
                            }
                        });
                    }); })];
            case 2:
                updatedStudent = _b.sent();
                res.json({
                    success: true,
                    message: 'Conduct note added successfully and permanently saved to database',
                    note: newNote_1,
                    student: updatedStudent
                });
                return [3 /*break*/, 4];
            case 3:
                error_20 = _b.sent();
                console.error('Error adding conduct note:', error_20);
                res.status(500).json({ error: 'Failed to add conduct note to database' });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
// Prevent deletion of conduct notes (they are permanent records)
router.delete('/:id/conduct-notes/:noteId', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        res.status(403).json({
            error: 'Conduct notes are permanent records and cannot be deleted',
            message: 'Conduct notes are designed to be permanent records for student history and cannot be removed once created.'
        });
        return [2 /*return*/];
    });
}); });
// Prevent editing of conduct notes (they are permanent records)
router.put('/:id/conduct-notes/:noteId', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        res.status(403).json({
            error: 'Conduct notes are permanent records and cannot be edited',
            message: 'Conduct notes are designed to be permanent records for student history and cannot be modified once created.'
        });
        return [2 /*return*/];
    });
}); });
// Approve overseer-admitted student and assign proper admission number
router.post('/:id/approve-overseer-admission', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var accessNumber, studentId, student, existingStudent, finalAdmissionId, getClassCode, classCode, now, currentYear, getMonthLetter, monthLetter, yearStudents, nextNumber, updatedStudent, error_21;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 7, , 8]);
                accessNumber = req.body.accessNumber;
                studentId = parseInt(req.params.id);
                return [4 /*yield*/, prisma.student.findUnique({
                        where: { id: studentId }
                    })];
            case 1:
                student = _a.sent();
                if (!student) {
                    return [2 /*return*/, res.status(404).json({ error: 'Student not found' })];
                }
                // Check if student was admitted by overseer
                if (student.admittedBy !== 'overseer') {
                    return [2 /*return*/, res.status(400).json({ error: 'This student was not admitted by overseer' })];
                }
                if (!(accessNumber && accessNumber !== 'None')) return [3 /*break*/, 3];
                return [4 /*yield*/, prisma.student.findFirst({
                        where: {
                            accessNumber: accessNumber,
                            status: 'active',
                            id: { not: studentId }
                        }
                    })];
            case 2:
                existingStudent = _a.sent();
                if (existingStudent) {
                    return [2 /*return*/, res.status(400).json({ error: 'Access number already exists' })];
                }
                _a.label = 3;
            case 3:
                finalAdmissionId = student.admissionId;
                if (!!finalAdmissionId) return [3 /*break*/, 5];
                getClassCode = function (className) {
                    switch (className) {
                        case 'Senior 1': return 'A';
                        case 'Senior 2': return 'B';
                        case 'Senior 3': return 'C';
                        case 'Senior 4': return 'D';
                        default: return 'X';
                    }
                };
                classCode = getClassCode(student.class);
                now = new Date();
                currentYear = now.getFullYear().toString().slice(-2);
                getMonthLetter = function (month) {
                    switch (month) {
                        case 1: return 'J'; // January
                        case 2: return 'F'; // February
                        case 3: return 'M'; // March
                        case 4: return 'A'; // April
                        case 5: return 'M'; // May
                        case 6: return 'J'; // June
                        case 7: return 'J'; // July
                        case 8: return 'A'; // August
                        case 9: return 'S'; // September
                        case 10: return 'O'; // October
                        case 11: return 'N'; // November
                        case 12: return 'D'; // December
                        default: return 'X';
                    }
                };
                monthLetter = getMonthLetter(now.getMonth() + 1);
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            admissionId: {
                                startsWith: "".concat(monthLetter).concat(currentYear)
                            }
                        },
                        orderBy: {
                            createdAt: 'asc'
                        }
                    })];
            case 4:
                yearStudents = _a.sent();
                nextNumber = yearStudents.length + 1;
                finalAdmissionId = "".concat(monthLetter).concat(currentYear).concat(classCode).concat(String(nextNumber).padStart(2, '0'));
                _a.label = 5;
            case 5: return [4 /*yield*/, prisma.student.update({
                    where: { id: studentId },
                    data: {
                        accessNumber: accessNumber || student.accessNumber,
                        admissionId: finalAdmissionId, // Assign the generated admission ID
                        admittedBy: 'admin', // Change from overseer to admin
                        sponsorshipStatus: 'enrolled', // Change from pending to enrolled
                        status: 'active',
                        updatedAt: new Date()
                    }
                })];
            case 6:
                updatedStudent = _a.sent();
                console.log('✅ Overseer-admitted student approved:', {
                    id: updatedStudent.id,
                    name: updatedStudent.name,
                    accessNumber: updatedStudent.accessNumber,
                    admissionId: updatedStudent.admissionId,
                    admittedBy: updatedStudent.admittedBy
                });
                res.json({
                    message: 'Student admission approved successfully',
                    student: updatedStudent
                });
                return [3 /*break*/, 8];
            case 7:
                error_21 = _a.sent();
                console.error('Error approving overseer admission:', error_21);
                res.status(500).json({ error: 'Failed to approve student admission' });
                return [3 /*break*/, 8];
            case 8: return [2 /*return*/];
        }
    });
}); });
// Get overseer-admitted students awaiting approval
router.get('/overseer-admitted/pending', function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var pendingStudents, error_22;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, prisma.student.findMany({
                        where: {
                            admittedBy: 'overseer',
                            status: 'active' // They're active but not properly admitted yet
                        },
                        orderBy: { createdAt: 'desc' }
                    })];
            case 1:
                pendingStudents = _a.sent();
                res.json(pendingStudents);
                return [3 /*break*/, 3];
            case 2:
                error_22 = _a.sent();
                console.error('Error fetching overseer-admitted students:', error_22);
                res.status(500).json({ error: 'Failed to fetch pending students' });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
exports.default = router;
