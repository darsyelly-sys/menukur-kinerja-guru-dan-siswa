 // Initialize charts
        document.addEventListener('DOMContentLoaded', function() {
            // Teacher Distribution Chart
            const teacherCtx = document.getElementById('teacherDistributionChart').getContext('2d');
            new Chart(teacherCtx, {
                type: 'bar',
                data: {
                    labels: ['Sangat Baik', 'Baik', 'Cukup', 'Perlu Peningkatan'],
                    datasets: [{
                        label: 'Jumlah Guru',
                        data: [4, 5, 2, 1],
                        backgroundColor: [
                            'rgba(54, 162, 235, 0.8)',
                            'rgba(75, 192, 192, 0.8)',
                            'rgba(255, 206, 86, 0.8)',
                            'rgba(255, 99, 132, 0.8)'
                        ],
                         borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
            // Student Distribution Chart
            const studentCtx = document.getElementById('studentDistributionChart').getContext('2d');
            new Chart(studentCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Sangat Baik', 'Baik', 'Cukup', 'Perlu Bimbingan'],
                    datasets: [{
                        data: [85, 120, 30, 10],
                        backgroundColor: [
                            'rgba(75, 192, 192, 0.8)',
                            'rgba(54, 162, 235, 0.8)',
                            'rgba(255, 206, 86, 0.8)',
                            'rgba(255, 99, 132, 0.8)'
                        ],
                        borderWidth: 1
                    }]
                },
                 options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
            // Performance Trend Chart
            const trendCtx = document.getElementById('performanceTrendChart').getContext('2d');
            new Chart(trendCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
                    datasets: [
                        {
                            label: 'Guru',
                            data: [78, 82, 80, 85, 88, 90],
                            borderColor: 'rgba(54, 162, 235, 1)',
                            backgroundColor: 'rgba(54, 162, 235, 0.2)',
                            tension: 0.4,
                            fill: true
                        },
                        {
                            label: 'Siswa',
                            data: [72, 75, 78, 80, 82, 85],
                            borderColor: 'rgba(75, 192, 192, 1)',
                            backgroundColor: 'rgba(75, 192, 192, 0.2)',
                            tension: 0.4,
                            fill: true
                        }
                    ]
                },
                  options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: false,
                            min: 70,
                            max: 100
                        }
                    }
                }
            });
            // Rating button functionality
            document.querySelectorAll('button[data-criteria]').forEach(button => {
                button.addEventListener('click', function() {
                    const criteria = this.getAttribute('data-criteria');
                    const value = this.getAttribute('data-value');
                    
                    // Remove active class from siblings
                    const siblings = this.parentElement.querySelectorAll('button');
                    siblings.forEach(btn => btn.classList.remove('bg-blue-600', 'text-white'));
                    
                    // Add active class to clicked button
                    this.classList.add('bg-blue-600', 'text-white');
                });
            });
            // Form submission
            document.getElementById('teacherEvaluationForm').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Penilaian guru berhasil disimpan!');
                this.reset();
            });
            document.getElementById('studentEvaluationForm').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Penilaian siswa berhasil disimpan!');
                this.reset();
            });
        });