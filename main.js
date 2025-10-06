// Main application functionality for Schengen Visa Consulate Finder

document.addEventListener('DOMContentLoaded', function() {
    const visaForm = document.getElementById('visaForm');
    const resultDiv = document.getElementById('result');
    
    visaForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const country = document.getElementById('country').value.trim();
        const state = document.getElementById('state').value.trim();
        
        if (!country || !state) {
            showError('Please select both country and state.');
            return;
        }
        
        findAndDisplayConsulate(country, state);
    });
    
    function findAndDisplayConsulate(country, state) {
        if (!consulates[country]) {
            showError(`Sorry, no consulate information available for ${country}.`);
            return;
        }
        
        const consulate = findConsulateForState(country, state);
        
        if (consulate) {
            displayConsulateInfo(consulate, country);
        } else {
            showNoConsulateFound(country, state);
        }
    }
    
    function findConsulateForState(country, state) {
        const countryConsulates = consulates[country];
        
        // First try to find exact state match
        for (const consulate of countryConsulates) {
            if (consulate.states.includes(state)) {
                return consulate;
            }
        }
        
        // If no exact match, check for "All U.S. states" fallback
        for (const consulate of countryConsulates) {
            if (consulate.states.includes("All U.S. states and territories")) {
                return consulate;
            }
        }
        
        // Check for regional fallbacks
        for (const consulate of countryConsulates) {
            if (consulate.states.some(area => area.includes("Region"))) {
                return consulate;
            }
        }
        
        return countryConsulates[0]; // fallback to first consulate
    }
    
    function displayConsulateInfo(consulate, country) {
        const portalLink = visaPortals[country] || '#';
        
        let emailHtml = '';
        if (consulate.email) {
            emailHtml = `<p><strong>Email:</strong> <a href="mailto:${consulate.email}">${consulate.email}</a></p>`;
        }
        
        let jurisdictionHtml = '';
        if (consulate.states && consulate.states.length > 0) {
            const jurisdictionText = Array.isArray(consulate.states) ? consulate.states.join(', ') : consulate.states;
            jurisdictionHtml = `<p><strong>Jurisdiction:</strong> ${jurisdictionText}</p>`;
        }
        
        resultDiv.innerHTML = `
            <div class="consulate-card">
                <h3>${consulate.office}</h3>
                <div class="contact-info">
                    <p><strong>Address:</strong> ${consulate.address}</p>
                    <p><strong>Phone:</strong> ${consulate.phone}</p>
                    ${emailHtml}
                    ${jurisdictionHtml}
                </div>
                
                <div class="hours-note">
                    <strong>Note:</strong> Consulates typically operate by appointment only. Please contact them directly to confirm current hours and requirements.
                </div>
                
                <a href="${portalLink}" target="_blank" rel="noopener" class="visa-portal-link">
                    Official ${country} Visa Application Portal
                </a>
            </div>
        `;
    }
    
    function showNoConsulateFound(country, state) {
        resultDiv.innerHTML = `
            <div class="no-results">
                <h3>No Specific Consulate Found</h3>
                <p>We couldn't find a specific consulate for ${state} under ${country} jurisdiction.</p>
                <p>Please contact the main embassy or check the official visa portal for guidance.</p>
                ${visaPortals[country] ? `<a href="${visaPortals[country]}" target="_blank" rel="noopener" class="visa-portal-link">Visit Official ${country} Visa Portal</a>` : ''}
            </div>
        `;
    }
    
    function showError(message) {
        resultDiv.innerHTML = `
            <div class="no-results">
                <p>${message}</p>
            </div>
        `;
    }
    
    // Make function available globally for potential external use
    window.findConsulate = findConsulateForState;
});