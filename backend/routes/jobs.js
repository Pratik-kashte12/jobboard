const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const auth = require('../middleware/auth');

// Get all jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().populate('employer', 'name email');
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get single job
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('employer', 'name email');
    if (!job) return res.status(404).json({ msg: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Post a job (employer only)
router.post('/', auth, async (req, res) => {
  try {
    const { title, company, location, description, salary, jobType } = req.body;
    const job = new Job({
      title, company, location, description, salary, jobType,
      employer: req.user.id
    });
    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Apply for job
router.post('/:id/apply', auth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ msg: 'Job not found' });

    if (job.applicants.includes(req.user.id)) {
      return res.status(400).json({ msg: 'Already applied' });
    }

    job.applicants.push(req.user.id);
    await job.save();
    res.json({ msg: 'Applied successfully' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Delete job
router.delete('/:id', auth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ msg: 'Job not found' });
    if (job.employer.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    await job.deleteOne();
    res.json({ msg: 'Job removed' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;