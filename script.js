document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('resumeUpload');
    const fileInfo = document.getElementById('fileInfo');
    let uploadedFileName = "";

    // File Input Interactions
    dropzone.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', (e) => {
        if(e.target.files.length > 0) {
            uploadedFileName = e.target.files[0].name;
            fileInfo.textContent = `Selected file: ${uploadedFileName}`;
        }
    });

    // Handle drag and drop
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.style.backgroundColor = "#e2e8f0";
    });

    dropzone.addEventListener('dragleave', () => {
        dropzone.style.backgroundColor = "#f8fafc";
    });

    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.style.backgroundColor = "#f8fafc";
        if(e.dataTransfer.files.length > 0) {
            fileInput.files = e.dataTransfer.files;
            uploadedFileName = e.dataTransfer.files[0].name;
            fileInfo.textContent = `Selected file: ${uploadedFileName}`;
        }
    });

    // Form submission parsing to downloadable JSON file
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            personalInformation: {
                fullName: document.getElementById('fullName').value,
                dateOfBirth: document.getElementById('dob').value,
                gender: document.querySelector('input[name="gender"]:checked')?.value || "",
                address: document.getElementById('address').value,
                city: document.getElementById('city').value,
                state: document.getElementById('state').value,
                zipCode: document.getElementById('zipCode').value,
                phoneNumber: document.getElementById('phone').value,
                emailAddress: document.getElementById('email').value
            },
            jobDetails: {
                positionAppliedFor: document.getElementById('position').value,
                preferredJobLocation: document.getElementById('location').value,
                expectedSalary: document.getElementById('salary').value,
                dateAvailableToStart: document.getElementById('startDate').value,
                legallyAuthorized: document.querySelector('input[name="authorized"]:checked')?.value || ""
            },
            employmentHistory: {
                mostRecentEmployer: {
                    employerName: document.getElementById('recentEmployer').value,
                    jobTitle: document.getElementById('recentTitle').value,
                    startDate: document.getElementById('recentStart').value,
                    endDate: document.getElementById('recentEnd').value,
                    reasonForLeaving: document.getElementById('recentReason').value
                },
                relevantWorkExperienceSummary: document.getElementById('experienceSummary').value
            },
            attachments: {
                resumeFileName: uploadedFileName
            },
            additionalInformation: document.getElementById('additionalInfo').value,
            submittedAt: new Date().toISOString()
        };

        // Trigger local save down as a structured JSON file
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(formData, null, 4));
        const downloadAnchor = document.createElement('a');
        
        // Custom dynamic name based on applicant name
        const cleanName = formData.personalInformation.fullName.replace(/\s+/g, '_') || "registration";
        
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `${cleanName}_application.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
    });
});