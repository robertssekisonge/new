const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data storage
let academicRecords = [];

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Marks server is running!', 
    timestamp: new Date().toISOString(),
    status: 'healthy',
    recordsCount: academicRecords.length
  });
});

// Save marks endpoint
app.post('/api/academic', (req, res) => {
  try {
    const { studentId, studentName, className, streamName, term, year, subjects, totalMarks, percentage, overallGrade, overallComment, position, teacherId, teacherName } = req.body;
    
    console.log('📝 Saving marks for:', studentName, 'in', className, streamName, term, year);
    console.log('📊 Marks data:', { totalMarks, percentage, overallGrade, position });
    
    // Check if record already exists
    const existingIndex = academicRecords.findIndex(record => 
      record.studentId === studentId && record.term === term && record.year === year
    );
    
    const recordData = {
      id: existingIndex >= 0 ? academicRecords[existingIndex].id : Date.now(),
      studentId,
      studentName,
      className,
      streamName,
      term,
      year,
      subjects,
      totalMarks,
      percentage,
      overallGrade,
      overallComment,
      position,
      teacherId,
      teacherName,
      createdAt: existingIndex >= 0 ? academicRecords[existingIndex].createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    if (existingIndex >= 0) {
      // Update existing record
      academicRecords[existingIndex] = recordData;
      console.log('✅ Updated existing marks record');
    } else {
      // Create new record
      academicRecords.push(recordData);
      console.log('✅ Created new marks record');
    }
    
    res.json(recordData);
  } catch (error) {
    console.error('❌ Error saving marks:', error);
    res.status(500).json({ error: 'Failed to save academic record' });
  }
});

// Get student marks endpoint
app.get('/api/academic/student/:studentId', (req, res) => {
  try {
    const { studentId } = req.params;
    const { term, year } = req.query;
    
    console.log('🔍 Fetching marks for student:', studentId, 'term:', term, 'year:', year);
    
    const records = academicRecords.filter(record => 
      record.studentId === studentId && 
      (term ? record.term === term : true) && 
      (year ? record.year === year : true)
    );
    
    console.log('📊 Found', records.length, 'records');
    res.json(records);
  } catch (error) {
    console.error('❌ Error fetching student marks:', error);
    res.status(500).json({ error: 'Failed to fetch student marks' });
  }
});

// Recompute positions endpoint
app.post('/api/academic/recompute-positions', (req, res) => {
  try {
    const { className, streamName, term, year } = req.body;
    
    console.log('🔄 Recomputing positions for:', className, streamName, term, year);
    
    // Get all records for this class/stream/term/year
    const classRecords = academicRecords.filter(record => 
      record.className === className && 
      record.streamName === streamName && 
      record.term === term && 
      record.year === year
    );
    
    // Sort by percentage (descending)
    classRecords.sort((a, b) => b.percentage - a.percentage);
    
    // Update positions
    classRecords.forEach((record, index) => {
      record.position = index + 1;
      const existingIndex = academicRecords.findIndex(r => r.id === record.id);
      if (existingIndex >= 0) {
        academicRecords[existingIndex] = record;
      }
    });
    
    console.log('✅ Positions recomputed for', classRecords.length, 'students');
    res.json({ 
      success: true, 
      records: classRecords,
      message: `Positions updated for ${classRecords.length} students`
    });
  } catch (error) {
    console.error('❌ Error recomputing positions:', error);
    res.status(500).json({ error: 'Failed to recompute positions' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Marks server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📝 Academic API: http://localhost:${PORT}/api/academic`);
  console.log(`🔍 Student marks: http://localhost:${PORT}/api/academic/student/:id`);
  console.log(`🔄 Position recompute: http://localhost:${PORT}/api/academic/recompute-positions`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down marks server...');
  process.exit(0);
});










