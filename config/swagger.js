const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Study Abroad Platform API',
      version: '1.0.0',
      description: 'A comprehensive API for managing study abroad applications, institutions, programs, and user profiles',
      contact: {
        name: 'Study Abroad Platform',
        email: 'support@studyabroad.com'
      }
    },
    servers: [
      {
        url: process.env.API_URL || 'http://localhost:5000',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'User ID'
            },
            role: {
              type: 'string',
              default: 'student',
              description: 'User role'
            },
            name: {
              type: 'string',
              description: 'User full name'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address'
            },
            phone: {
              type: 'string',
              description: 'User phone number'
            },
            dob: {
              type: 'string',
              format: 'date',
              description: 'Date of birth'
            },
            nationality: {
              type: 'string',
              description: 'User nationality'
            },
            address: {
              type: 'object',
              properties: {
                country: { type: 'string' },
                city: { type: 'string' },
                street: { type: 'string' },
                zip: { type: 'string' }
              }
            },
            academicBackground: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  level: { type: 'string' },
                  institution: { type: 'string' },
                  gpa: { type: 'string' },
                  year: { type: 'number' }
                }
              }
            },
            workExperience: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  company: { type: 'string' },
                  designation: { type: 'string' },
                  years: { type: 'number' }
                }
              }
            },
            uploadedDocuments: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  type: { type: 'string' },
                  fileUrl: { type: 'string' },
                  verified: { type: 'boolean' },
                  originalName: { type: 'string' },
                  uploadedAt: { type: 'string', format: 'date-time' }
                }
              }
            },
            emailVerified: {
              type: 'boolean',
              description: 'Email verification status'
            },
            profileImage: {
              type: 'object',
              properties: {
                url: { type: 'string' },
                publicId: { type: 'string' },
                uploadedAt: { type: 'string', format: 'date-time' }
              }
            }
          }
        },
        Admin: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'Admin ID'
            },
            role: {
              type: 'string',
              enum: ['superadmin', 'counselor', 'support', 'finance', 'recruiter'],
              description: 'Admin role'
            },
            name: {
              type: 'string',
              description: 'Admin name'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Admin email'
            },
            phone: {
              type: 'string',
              description: 'Admin phone'
            },
            permissions: {
              type: 'array',
              items: { type: 'string' }
            },
            emailVerified: {
              type: 'boolean',
              description: 'Email verification status'
            }
          }
        },
        ProfileCompletion: {
          type: 'object',
          properties: {
            percentage: {
              type: 'number',
              description: 'Profile completion percentage'
            },
            level: {
              type: 'string',
              enum: ['complete', 'almost_complete', 'half_complete', 'partially_complete', 'incomplete'],
              description: 'Profile completion level'
            },
            missingFields: {
              type: 'array',
              items: { type: 'string' },
              description: 'List of missing fields'
            },
            breakdown: {
              type: 'object',
              properties: {
                basic: { type: 'number' },
                address: { type: 'number' },
                academic: { type: 'number' },
                work: { type: 'number' },
                documents: { type: 'number' }
              }
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              description: 'Error message'
            }
          }
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./routes/*.js', './controllers/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = specs;
