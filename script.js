const jobs = [
  {
    title: 'Senior Frontend Engineer',
    company: 'NovaGrid',
    location: 'Remote',
    type: 'Full-time',
    summary: 'Build polished dashboards and improve performance for a fast-growing SaaS platform.'
  },
  {
    title: 'Product Designer',
    company: 'BrightPath',
    location: 'New York',
    type: 'Contract',
    summary: 'Lead end-to-end design for analytics and onboarding experiences across web products.'
  },
  {
    title: 'Marketing Operations Specialist',
    company: 'Lumen Labs',
    location: 'Austin',
    type: 'Full-time',
    summary: 'Own campaign reporting, automation, and insights for a multi-channel growth team.'
  },
  {
    title: 'Backend Developer',
    company: 'Northstar AI',
    location: 'Seattle',
    type: 'Hybrid',
    summary: 'Develop robust APIs and data pipelines to support AI-powered customer tools.'
  },
  {
    title: 'Customer Success Manager',
    company: 'FlowForge',
    location: 'Remote',
    type: 'Full-time',
    summary: 'Guide implementation and adoption for enterprise clients in a collaborative team.'
  },
  {
    title: 'QA Engineer',
    company: 'Pixel Harbor',
    location: 'London',
    type: 'Part-time',
    summary: 'Create test plans and improve release confidence for an online retail platform.'
  }
];

const jobsGrid = document.getElementById('jobsGrid');
const searchInput = document.getElementById('searchInput');
const locationFilter = document.getElementById('locationFilter');
const typeFilter = document.getElementById('typeFilter');
const resultsCount = document.getElementById('resultsCount');
const resetButton = document.getElementById('resetButton');

function populateFilters() {
  const locations = ['all', ...new Set(jobs.map((job) => job.location))];
  const types = ['all', ...new Set(jobs.map((job) => job.type))];

  locations.forEach((location) => {
    const option = document.createElement('option');
    option.value = location;
    option.textContent = location === 'all' ? 'All locations' : location;
    locationFilter.appendChild(option);
  });

  types.forEach((type) => {
    const option = document.createElement('option');
    option.value = type;
    option.textContent = type === 'all' ? 'All types' : type;
    typeFilter.appendChild(option);
  });
}

function renderJobs() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedLocation = locationFilter.value;
  const selectedType = typeFilter.value;

  const filteredJobs = jobs.filter((job) => {
    const matchesQuery =
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.summary.toLowerCase().includes(query);
    const matchesLocation = selectedLocation === 'all' || job.location === selectedLocation;
    const matchesType = selectedType === 'all' || job.type === selectedType;

    return matchesQuery && matchesLocation && matchesType;
  });

  resultsCount.textContent = `${filteredJobs.length} result${filteredJobs.length === 1 ? '' : 's'}`;

  if (!filteredJobs.length) {
    jobsGrid.innerHTML = '<div class="empty-state">No matching roles found. Try broadening your filters.</div>';
    return;
  }

  jobsGrid.innerHTML = filteredJobs
    .map(
      (job) => `
        <article class="job-card">
          <span class="badge">${job.type}</span>
          <h3>${job.title}</h3>
          <strong>${job.company}</strong>
          <div class="meta">
            <span>${job.location}</span>
            <span>•</span>
            <span>${job.type}</span>
          </div>
          <p>${job.summary}</p>
        </article>
      `
    )
    .join('');
}

[searchInput, locationFilter, typeFilter].forEach((input) => {
  input.addEventListener('input', renderJobs);
  input.addEventListener('change', renderJobs);
});

resetButton.addEventListener('click', () => {
  searchInput.value = '';
  locationFilter.value = 'all';
  typeFilter.value = 'all';
  renderJobs();
});

populateFilters();
renderJobs();
