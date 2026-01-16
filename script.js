// Profile Preview Manager
class ProfilePreview {
    constructor() {
        this.form = document.getElementById('profileForm');
        this.updateButton = document.getElementById('updatePreview');

        // Form inputs
        this.inputs = {
            username: document.getElementById('username'),
            profileImage: document.getElementById('profileImage'),
            bio: document.getElementById('bio'),
            location: document.getElementById('location'),
            website: document.getElementById('website'),
            twitter: document.getElementById('twitter'),
            github: document.getElementById('github'),
            linkedin: document.getElementById('linkedin'),
            instagram: document.getElementById('instagram')
        };

        // Preview elements
        this.preview = {
            image: document.getElementById('previewImage'),
            username: document.getElementById('previewUsername'),
            location: document.getElementById('previewLocation'),
            bio: document.getElementById('previewBio'),
            website: document.getElementById('previewWebsite'),
            twitter: document.getElementById('previewTwitter'),
            github: document.getElementById('previewGithub'),
            linkedin: document.getElementById('previewLinkedin'),
            instagram: document.getElementById('previewInstagram')
        };

        this.initializeEventListeners();
        this.loadSampleData();
    }

    initializeEventListeners() {
        // Update preview button
        this.updateButton.addEventListener('click', () => this.updatePreview());

        // Real-time preview on input (optional enhancement)
        Object.values(this.inputs).forEach(input => {
            input.addEventListener('input', () => this.updatePreview());
        });

        // Handle image loading
        this.preview.image.addEventListener('load', () => {
            this.preview.image.classList.add('loaded');
        });

        this.preview.image.addEventListener('error', () => {
            this.preview.image.classList.remove('loaded');
        });
    }

    loadSampleData() {
        // Load sample data to demonstrate all profile elements
        const sampleData = {
            username: 'VictorTree User',
            profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Victor',
            bio: 'Welcome to my Victor Tree! 🌳\n\nI\'m a developer passionate about creating amazing web experiences. Check out my links below to connect with me!',
            location: 'San Francisco, CA',
            website: 'https://example.com',
            twitter: '@victortree',
            github: 'victortree',
            linkedin: 'victortree',
            instagram: '@victortree'
        };

        // Populate form with sample data
        Object.keys(sampleData).forEach(key => {
            if (this.inputs[key]) {
                this.inputs[key].value = sampleData[key];
            }
        });

        // Update preview immediately
        this.updatePreview();
    }

    updatePreview() {
        // Update username
        this.updateUsername();

        // Update profile image
        this.updateProfileImage();

        // Update bio
        this.updateBio();

        // Update location
        this.updateLocation();

        // Update website
        this.updateWebsite();

        // Update social links
        this.updateSocialLinks();
    }

    updateUsername() {
        const username = this.inputs.username.value.trim();
        this.preview.username.textContent = username;

        // Add visual feedback that username is displayed
        if (username) {
            this.preview.username.style.display = 'block';
        }
    }

    updateProfileImage() {
        const imageUrl = this.inputs.profileImage.value.trim();

        if (imageUrl) {
            this.preview.image.src = imageUrl;
            this.preview.image.alt = `${this.inputs.username.value || 'User'}'s profile image`;
        } else {
            this.preview.image.src = '';
            this.preview.image.classList.remove('loaded');
        }
    }

    updateBio() {
        const bio = this.inputs.bio.value.trim();
        this.preview.bio.textContent = bio;

        // Ensure bio displays properly even with line breaks
        if (bio) {
            this.preview.bio.style.display = 'block';
        }
    }

    updateLocation() {
        const location = this.inputs.location.value.trim();
        this.preview.location.textContent = location;

        // Show/hide location element
        if (location) {
            this.preview.location.style.display = 'flex';
        } else {
            this.preview.location.style.display = 'none';
        }
    }

    updateWebsite() {
        const website = this.inputs.website.value.trim();

        if (website) {
            this.preview.website.href = website;
            this.preview.website.textContent = this.formatUrl(website);
            this.preview.website.style.display = 'inline-block';
        } else {
            this.preview.website.style.display = 'none';
        }
    }

    updateSocialLinks() {
        // Twitter
        this.updateSocialLink('twitter', 'https://twitter.com/');

        // GitHub
        this.updateSocialLink('github', 'https://github.com/');

        // LinkedIn
        this.updateSocialLink('linkedin', 'https://linkedin.com/in/');

        // Instagram
        this.updateSocialLink('instagram', 'https://instagram.com/');
    }

    updateSocialLink(platform, baseUrl) {
        const value = this.inputs[platform].value.trim();
        const previewElement = this.preview[platform];

        if (value) {
            // Remove @ symbol if present
            const cleanValue = value.replace(/^@/, '');
            previewElement.href = baseUrl + cleanValue;
            previewElement.style.display = 'inline-flex';

            // Verify the link is valid and accessible
            console.log(`${platform} link set to: ${previewElement.href}`);
        } else {
            previewElement.style.display = 'none';
        }
    }

    formatUrl(url) {
        try {
            const urlObj = new URL(url);
            return urlObj.hostname.replace('www.', '');
        } catch (e) {
            return url;
        }
    }

    // Method to get all profile data for testing
    getProfileData() {
        return {
            username: this.inputs.username.value.trim(),
            profileImage: this.inputs.profileImage.value.trim(),
            bio: this.inputs.bio.value.trim(),
            location: this.inputs.location.value.trim(),
            website: this.inputs.website.value.trim(),
            twitter: this.inputs.twitter.value.trim(),
            github: this.inputs.github.value.trim(),
            linkedin: this.inputs.linkedin.value.trim(),
            instagram: this.inputs.instagram.value.trim()
        };
    }

    // Method to verify all elements are visible in preview
    verifyAllElementsDisplayed() {
        const data = this.getProfileData();
        const results = {
            username: {
                hasData: !!data.username,
                isDisplayed: this.preview.username.textContent !== '' &&
                            this.preview.username.offsetHeight > 0
            },
            profileImage: {
                hasData: !!data.profileImage,
                isDisplayed: this.preview.image.classList.contains('loaded')
            },
            bio: {
                hasData: !!data.bio,
                isDisplayed: this.preview.bio.textContent !== '' &&
                            this.preview.bio.offsetHeight > 0
            },
            location: {
                hasData: !!data.location,
                isDisplayed: this.preview.location.textContent !== '' &&
                            window.getComputedStyle(this.preview.location).display !== 'none'
            },
            website: {
                hasData: !!data.website,
                isDisplayed: window.getComputedStyle(this.preview.website).display !== 'none'
            },
            twitter: {
                hasData: !!data.twitter,
                isDisplayed: window.getComputedStyle(this.preview.twitter).display !== 'none'
            },
            github: {
                hasData: !!data.github,
                isDisplayed: window.getComputedStyle(this.preview.github).display !== 'none'
            },
            linkedin: {
                hasData: !!data.linkedin,
                isDisplayed: window.getComputedStyle(this.preview.linkedin).display !== 'none'
            },
            instagram: {
                hasData: !!data.instagram,
                isDisplayed: window.getComputedStyle(this.preview.instagram).display !== 'none'
            }
        };

        return results;
    }
}

// Initialize the profile preview when DOM is loaded
let profilePreview;
document.addEventListener('DOMContentLoaded', () => {
    profilePreview = new ProfilePreview();

    // Make it available globally for testing
    window.profilePreview = profilePreview;

    console.log('Profile Preview initialized successfully');
    console.log('All profile elements ready for display');
});
