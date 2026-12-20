import { Link, Links, Meta, NavLink, Navigate, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, UNSAFE_withHydrateFallbackProps, useLocation, useNavigate, useParams, useRouteLoaderData, useSearchParams } from "react-router";
import { isbot } from "isbot";
import { renderToReadableStream } from "react-dom/server";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, Archive, ArrowLeft, ArrowRight, Award, CalendarDays, Check, CheckCircle2, ChevronLeft, ChevronRight, ClipboardCheck, ClipboardList, Clock3, Copy, Download, DraftingCompass, Droplets, Eye, EyeOff, Factory, FileCheck2, FileDown, FilePlus2, FileText, Flame, FlaskConical, Gauge, GitBranch, Info, Languages, LayoutDashboard, LoaderCircle, LogOut, Mail, Menu, MessageSquareText, Package, PackageSearch, Paperclip, RefreshCw, RotateCcw, Save, Search, Send, Settings2, ShieldCheck, Target, Truck, UserRound, UsersRound, X, Zap } from "lucide-react";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// node_modules/@react-router/dev/dist/config/defaults/entry.server.web.tsx
var entry_server_web_exports = /* @__PURE__ */ __exportAll({
	default: () => handleRequest,
	streamTimeout: () => streamTimeout
});
var streamTimeout = 5e3;
async function handleRequest(request, responseStatusCode, responseHeaders, routerContext, _loadContext) {
	if (request.method.toUpperCase() === "HEAD") return new Response(null, {
		status: responseStatusCode,
		headers: responseHeaders
	});
	let shellRendered = false;
	let userAgent = request.headers.get("user-agent");
	const body = await renderToReadableStream(/* @__PURE__ */ jsx(ServerRouter, {
		context: routerContext,
		url: request.url
	}), {
		signal: AbortSignal.timeout(6e3),
		onError(error) {
			responseStatusCode = 500;
			if (shellRendered) console.error(error);
		}
	});
	shellRendered = true;
	if (userAgent && isbot(userAgent) || routerContext.isSpaMode) await body.allReady;
	responseHeaders.set("Content-Type", "text/html");
	return new Response(body, {
		headers: responseHeaders,
		status: responseStatusCode
	});
}
var common_default$1 = {
	brand: {
		"name": "ARTA ENGINEERING",
		"tagline": "Engineering Reliable Operations"
	},
	home: {
		"eyebrow": "INDUSTRIAL ENGINEERING & EQUIPMENT SUPPLY",
		"title": "Engineering Supply & Solutions for Critical Industries",
		"description": "Providing industrial equipment, engineering support, and reliable procurement solutions for complex industrial operations.",
		"exploreCapabilities": "Explore Our Capabilities",
		"capabilitiesLabel": "Engineering Capabilities",
		"highlights": {
			"engineeringSupport": "Engineering Support",
			"technicalEvaluation": "Technical Evaluation",
			"equipmentSourcing": "Equipment Sourcing"
		}
	},
	companyIntroduction: {
		"eyebrow": "ABOUT ARTA ENGINEERING",
		"title": "Engineering Beyond Equipment Supply",
		"description": "Industrial operations require more than access to equipment. They need informed selection, technical evaluation, and dependable coordination throughout the procurement process.",
		"supportingText": "Arta Engineering brings equipment supply and engineering support together to help organizations identify solutions aligned with their operational requirements.",
		"cta": "Learn More About Us",
		"imageAlt": "Industrial engineer reviewing mechanical equipment at an industrial facility"
	},
	coreServices: {
		"eyebrow": "OUR CORE SERVICES",
		"title": "Engineering Capabilities for Industrial Operations",
		"description": "From specialized equipment supply to engineering support, we provide solutions tailored to the needs of industrial operations and infrastructure projects.",
		"learnMore": "Explore Service",
		"items": {
			"equipmentSupply": { "description": "Supply of industrial pumps, valves, flow control, mechanical, and electrical equipment tailored to operational requirements." },
			"instrumentation": { "description": "Pressure, temperature, flow, and level measurement instruments, along with industrial sensors and control solutions." },
			"engineering": { "description": "Technical consultation, equipment selection, engineering support, and technical documentation for project requirements." },
			"procurement": { "description": "Equipment sourcing, technical evaluation, supplier coordination, and procurement support." },
			"projectSupport": { "description": "Technical coordination, equipment documentation, project supply support, and after-sales assistance." }
		}
	},
	industries: {
		"eyebrow": "INDUSTRIES WE SERVE",
		"title": "Engineering Solutions Across Critical Industries",
		"description": "From oil and gas to power generation and manufacturing, we provide solutions tailored to industrial and infrastructure requirements.",
		"explore": "Explore Industry",
		"items": {
			"oilGas": {
				"title": "Oil & Gas",
				"description": "Supporting upstream, midstream, and downstream operations through equipment supply and engineering solutions.",
				"imageAlt": "Oil and gas industrial facility with processing equipment"
			},
			"petrochemical": {
				"title": "Petrochemical",
				"description": "Process equipment supply, instrumentation, and engineering support for petrochemical facilities.",
				"imageAlt": "Process towers and equipment at a petrochemical facility"
			},
			"powerGeneration": {
				"title": "Power Generation",
				"description": "Mechanical, electrical, and instrumentation equipment for power plants and energy generation facilities.",
				"imageAlt": "Industrial turbine and power generation equipment"
			},
			"waterWastewater": {
				"title": "Water & Wastewater",
				"description": "Flow control, pumping, and instrumentation equipment for water treatment and wastewater facilities.",
				"imageAlt": "Industrial water and wastewater treatment facility"
			},
			"manufacturing": {
				"title": "Industrial Manufacturing",
				"description": "Equipment supply and technical support for manufacturing lines and industrial production facilities.",
				"imageAlt": "Industrial manufacturing factory and production machinery"
			}
		}
	},
	featuredProducts: {
		"eyebrow": "FEATURED PRODUCTS",
		"title": "Selected Industrial Equipment for Critical Operations",
		"description": "Explore a selection of industrial equipment and instrumentation for specialized industrial and infrastructure requirements.",
		"viewAll": "View All Products",
		"viewDetails": "View Product Details",
		"categories": {
			"pumps": "Pumps",
			"valves": "Valves",
			"instrumentation": "Instrumentation",
			"electricalEquipment": "Electrical Equipment"
		},
		"items": {
			"centrifugalPump": {
				"title": "Industrial Centrifugal Pump",
				"description": "Centrifugal pumps designed for fluid transfer across industrial processes and facilities."
			},
			"gateValve": {
				"title": "Industrial Gate Valve",
				"description": "Industrial valves designed to isolate flow in fluid transportation systems."
			},
			"pressureTransmitter": {
				"title": "Pressure Transmitter",
				"description": "Instrumentation for measuring and transmitting pressure data in process systems."
			},
			"flowMeter": {
				"title": "Electromagnetic Flow Meter",
				"description": "Flow measurement equipment for conductive fluids in industrial pipelines and facilities."
			},
			"electricMotor": {
				"title": "Industrial Electric Motor",
				"description": "Electric motors for driving industrial equipment and machinery."
			},
			"temperatureSensor": {
				"title": "Industrial Temperature Sensor",
				"description": "Temperature measurement instruments for monitoring thermal conditions in industrial processes."
			}
		},
		"detail": {
			"eyebrow": "PRODUCT DETAILS",
			"overview": "Product Overview",
			"requestQuote": "Request a Quote for This Product",
			"backToProducts": "Back to Products",
			"notFound": "The requested product could not be found."
		}
	},
	featuredProjects: {
		"eyebrow": "FEATURED PROJECTS",
		"title": "Industrial Engineering Case Studies",
		"description": "Illustrative studies demonstrating engineering approaches, equipment selection, and procurement solutions for industrial requirements.",
		"caseStudyLabel": "Concept Case Study",
		"exploreCaseStudy": "Explore Case Study",
		"viewAll": "View All Projects",
		"items": {
			"waterPumping": {
				"title": "Industrial Water Pumping System",
				"cardDescription": "A conceptual study of equipment selection and supply for an industrial water pumping system.",
				"overview": "This conceptual scenario explores an equipment supply package for an industrial water pumping system. The main focus is on mechanical equipment selection, component coordination, and matching the proposed package to operational requirements.",
				"scope": "Reviewing system requirements, selecting suitable pumps, identifying drive equipment, specifying required valves, and coordinating related instrumentation.",
				"challenges": "Coordinating pump performance with operating conditions, selecting compatible equipment, and providing suitable flow monitoring and control within the system.",
				"solution": "Proposing an integrated package consisting of pumps, electric motors, valves, and measurement instruments. Equipment selection is based on defined operational requirements and technical compatibility reviews.",
				"coverAlt": "Industrial water pumping facility and fluid transfer equipment",
				"gallery": {
					"main": "Industrial centrifugal pump assembly",
					"detail": "Water transfer and flow control equipment details"
				},
				"equipment": {
					"centrifugalPumps": "Industrial centrifugal pumps",
					"electricMotors": "Industrial electric motors",
					"isolationValves": "Isolation valves",
					"flowMeters": "Industrial flow meters",
					"pressureTransmitters": "Pressure transmitters"
				}
			},
			"flowControl": {
				"title": "Flow Control Equipment Supply",
				"cardDescription": "An illustrative scenario for selecting and supplying valves and flow control equipment for process pipelines.",
				"overview": "This case study presents a hypothetical equipment supply scenario for flow control across industrial pipelines. Its purpose is to demonstrate requirement review, equipment selection, and technical coordination within a supply package.",
				"scope": "Reviewing process line specifications, identifying valve types, selecting control equipment, and preparing technical information required for procurement.",
				"challenges": "Matching valve types to process conditions, reviewing control equipment compatibility, and ensuring technical consistency across the proposed equipment package.",
				"solution": "Developing a proposed package of industrial valves, actuators, and pressure monitoring instruments, supported by technical specification and procurement documentation reviews.",
				"coverAlt": "Industrial valves and process pipeline equipment",
				"gallery": {
					"main": "Flow control valves installed in industrial pipelines",
					"detail": "Industrial valve and process piping details"
				},
				"equipment": {
					"controlValves": "Industrial control valves",
					"gateValves": "Gate valves",
					"actuators": "Industrial actuators",
					"pressureInstruments": "Pressure measurement instruments"
				}
			},
			"instrumentation": {
				"title": "Industrial Instrumentation Package",
				"cardDescription": "A conceptual study of measurement equipment selection and coordination for a process system.",
				"overview": "This illustrative scenario focuses on a conceptual instrumentation package for monitoring operating conditions in a process facility. Selecting suitable measurement instruments and coordinating their technical information are the main themes of this study.",
				"scope": "Identifying measurement points, selecting pressure and temperature instruments, reviewing flow measurement options, and preparing technical documentation.",
				"challenges": "Selecting instruments appropriate for each measurement parameter, reviewing compatibility with process conditions, and coordinating the information required for installation and operation.",
				"solution": "Proposing a coordinated package of pressure transmitters, temperature sensors, and flow measurement instruments, supported by an equipment schedule and relevant technical documentation.",
				"coverAlt": "Industrial instrumentation equipment and process transmitters",
				"gallery": {
					"main": "Pressure measurement instruments in a process facility",
					"detail": "Industrial temperature and flow measurement equipment"
				},
				"equipment": {
					"pressureTransmitters": "Pressure transmitters",
					"temperatureSensors": "Industrial temperature sensors",
					"flowMeters": "Industrial flow meters",
					"signalAccessories": "Instrumentation accessories and connections"
				}
			}
		}
	},
	projectsPage: {
		"eyebrow": "PROJECT PORTFOLIO",
		"title": "Explore Our Industrial Engineering Case Studies",
		"description": "Review illustrative case studies covering industrial equipment supply, flow control solutions, and instrumentation packages."
	},
	projectDetail: {
		"eyebrow": "CONCEPT CASE STUDY",
		"conceptNotice": "This is an illustrative concept prepared for portfolio demonstration. It does not represent an executed project or an actual company's project history.",
		"industry": "Related Industry",
		"overview": "Project Overview",
		"scope": "Project Scope",
		"challenges": "Challenges",
		"proposedSolution": "Proposed Solution",
		"equipmentInvolved": "Equipment Involved",
		"gallery": "Project Gallery",
		"relatedServices": "Related Services",
		"backToProjects": "Back to Projects",
		"notFound": "The requested case study could not be found."
	},
	ourApproach: {
		"eyebrow": "OUR APPROACH",
		"title": "A Structured Process for Industrial Solutions",
		"description": "From understanding operational requirements to equipment sourcing and support, each step focuses on technical requirements and project needs.",
		"stepsLabel": "Collaboration Process",
		"steps": {
			"requirements": {
				"title": "Understanding Requirements",
				"description": "Reviewing operational needs, process conditions, and project scope to define supply requirements."
			},
			"evaluation": {
				"title": "Technical Evaluation",
				"description": "Reviewing specifications and assessing equipment options against technical and operational requirements."
			},
			"sourcing": {
				"title": "Equipment Sourcing",
				"description": "Identifying supply options, coordinating with suppliers, and reviewing the required technical documentation."
			},
			"delivery": {
				"title": "Delivery & Support",
				"description": "Coordinating delivery activities and providing technical follow-up and support within the agreed scope."
			}
		}
	},
	finalCta: {
		"eyebrow": "LET'S DISCUSS YOUR REQUIREMENTS",
		"title": "Looking for the Right Industrial Solution?",
		"description": "Share your project requirements and explore a suitable path for equipment selection and procurement.",
		"button": "Request a Quote"
	},
	productsPage: {
		"eyebrow": "PRODUCT CATALOG",
		"title": "Industrial Equipment & Products",
		"description": "Explore a selection of industrial equipment and instrumentation for specialized industrial and infrastructure requirements.",
		"searchPlaceholder": "Search by product name or category...",
		"searchLabel": "Search products",
		"filters": {
			"label": "Product Categories",
			"all": "All Products"
		},
		"sort": {
			"label": "Sort By",
			"featured": "Featured Products",
			"nameAsc": "Name: A to Z",
			"nameDesc": "Name: Z to A"
		},
		"resultsCount": "{{count}} products found",
		"emptyTitle": "No Products Found",
		"emptyDescription": "We couldn't find any products matching your search or selected filters.",
		"resetFilters": "Clear Filters"
	},
	productDetail: {
		"eyebrow": "PRODUCT DETAILS",
		"overview": "Product Overview",
		"technicalDescription": "Technical Description",
		"keyFeatures": "Key Features",
		"specifications": "Technical Specifications",
		"downloadCatalog": "Download Product Catalog",
		"catalogFile": "Product Catalog PDF",
		"requestQuote": "Request a Quote for This Product",
		"backToProducts": "Back to Products",
		"notFound": "The requested product could not be found.",
		"specificationParameter": "Parameter",
		"specificationValue": "Value",
		"items": {
			"centrifugalPump": {
				"technicalDescription": "A centrifugal pump is a type of dynamic pump that transfers energy to a fluid through a rotating impeller. This operating principle is used for fluid transfer across many industrial processes and facilities.",
				"features": {
					"fluidTransfer": "Suitable for fluid transfer applications across industrial processes and facilities.",
					"operatingPrinciple": "Operates through energy transfer from a rotating impeller to the fluid.",
					"selectionFactors": "Pump selection requires consideration of flow rate, head, fluid properties, and operating conditions."
				},
				"specifications": {
					"flowRate": "Flow Rate",
					"head": "Head",
					"operatingTemperature": "Operating Temperature",
					"pressure": "Operating Pressure",
					"connection": "Connection Size",
					"material": "Casing Material"
				}
			},
			"gateValve": {
				"technicalDescription": "An industrial gate valve is an isolation valve that uses a vertically moving gate to open or close the flow passage. It is primarily designed for fully open or fully closed operation and is generally not intended for continuous flow regulation.",
				"features": {
					"flowIsolation": "Designed for full flow isolation in industrial pipelines",
					"lowFlowResistance": "Relatively low pressure loss when fully open",
					"industrialApplications": "Suitable for water, oil, gas, and industrial process systems, depending on valve design and materials"
				},
				"specifications": {
					"sizeRange": "Size Range",
					"pressureClass": "Pressure Class",
					"operatingTemperature": "Operating Temperature",
					"bodyMaterial": "Body Material",
					"endConnection": "End Connection",
					"operation": "Operation"
				}
			},
			"pressureTransmitter": {
				"technicalDescription": "An industrial pressure transmitter is an instrument designed to measure the pressure of fluids and convert the measured value into a standardized electrical signal. This signal can be used for process indication, monitoring, and control within industrial automation systems. The measurement technology, output type, and operating range depend on the selected model and configuration.",
				"features": {
					"pressureMeasurement": "Continuous measurement of fluid pressure within the instrument's specified operating range",
					"signalTransmission": "Conversion of measured pressure into an electrical signal for transmission to control systems",
					"processIntegration": "Integration with industrial monitoring, control, and automation equipment, depending on the output configuration"
				},
				"specifications": {
					"measurementRange": "Pressure Measurement Range",
					"outputSignal": "Output Signal",
					"accuracy": "Measurement Accuracy",
					"supplyVoltage": "Power Supply",
					"processConnection": "Process Connection",
					"wettedMaterial": "Wetted Parts Material"
				}
			},
			"flowMeter": {
				"technicalDescription": "An electromagnetic flow meter is an instrument designed to measure the volumetric flow rate of electrically conductive liquids. It uses a magnetic field and measuring electrodes to determine flow through the measuring tube based on Faraday's law of electromagnetic induction. Since there are no moving parts in the flow path, this technology is suitable for many industrial applications. Fluid conductivity and material compatibility must be considered when selecting the instrument.",
				"features": {
					"conductiveLiquidMeasurement": "Measurement of volumetric flow rates in liquids with sufficient electrical conductivity",
					"noMovingParts": "No moving parts in the flow path, resulting in negligible pressure loss under suitable design conditions",
					"automationIntegration": "Integration with industrial monitoring and control systems, depending on the instrument's output and configuration"
				},
				"specifications": {
					"flowVelocityRange": "Flow Velocity Range",
					"nominalSize": "Nominal Size",
					"accuracy": "Measurement Accuracy",
					"outputSignal": "Output Signal",
					"powerSupply": "Power Supply",
					"linerElectrodeMaterial": "Liner / Electrode Material"
				}
			},
			"electricMotor": {
				"technicalDescription": "An industrial electric motor is an electromechanical device that converts electrical energy into mechanical energy, typically as rotational motion at the output shaft. These motors are used to drive industrial machinery and systems such as pumps, fans, compressors, and conveyors. Motor type, power rating, speed, supply voltage, cooling method, and mounting arrangement must be selected according to the operating requirements and system specifications.",
				"features": {
					"energyConversion": "Conversion of electrical energy into mechanical motion for industrial equipment",
					"industrialApplications": "Suitable for applications such as pumps, fans, compressors, and material handling systems",
					"systemIntegration": "Integration with mechanical equipment and industrial control and drive systems, depending on motor type"
				},
				"specifications": {
					"ratedPower": "Rated Power",
					"ratedVoltage": "Rated Voltage",
					"frequency": "Frequency",
					"ratedSpeed": "Rated Speed",
					"protectionClass": "Protection Rating",
					"insulationClass": "Insulation Class"
				}
			},
			"temperatureSensor": {
				"technicalDescription": "An industrial temperature sensor is a primary instrument used for temperature measurement and monitoring in industrial processes. These sensors use technologies such as Resistance Temperature Detectors (RTDs) or thermocouples to convert temperature changes into measurable electrical quantities. In RTD technology, the electrical resistance of the sensing element changes with temperature, while thermocouples generate a voltage through the Seebeck effect in response to a temperature difference. The sensor type, protective sheath material, and process connection should be selected according to operating conditions.",
				"features": {
					"measurementPrinciples": "RTD and thermocouple measurement technologies to suit different process requirements",
					"processMonitoring": "Temperature monitoring of industrial equipment and process fluids across various applications",
					"systemIntegration": "Connection to measurement, control, and automation systems through compatible inputs or a temperature transmitter"
				},
				"specifications": {
					"sensorType": "Sensor Type",
					"measurementRange": "Measurement Range",
					"accuracyClass": "Accuracy Class",
					"wiringConfiguration": "Wiring Configuration",
					"sheathMaterial": "Sheath Material",
					"processConnection": "Process Connection"
				}
			}
		}
	},
	servicesPage: {
		"hero": {
			"eyebrow": "OUR SERVICES",
			"title": "Industrial Engineering Services & Solutions",
			"description": "Explore our engineering, equipment supply, instrumentation, procurement, and industrial project support capabilities.",
			"primaryCta": "Request a Quote",
			"secondaryCta": "Explore Our Services"
		},
		"catalog": {
			"eyebrow": "OUR CAPABILITIES",
			"title": "Services Supporting Industrial Operations",
			"description": "Explore our five service areas, from industrial equipment supply and instrumentation to engineering solutions, procurement, and project support."
		}
	},
	quotePage: {
		"eyebrow": "REQUEST A QUOTE",
		"title": "Let's Discuss Your Industrial Requirements",
		"description": "Share your technical and operational requirements with us. Our team will review your inquiry and get in touch to discuss a suitable solution.",
		"formTitle": "Inquiry Information",
		"formDescription": "Please complete the following information so we can better understand your requirements.",
		"requiredNote": "Fields marked with an asterisk are required.",
		"contactTitle": "Let's Stay in Touch",
		"contactDescription": "Contact us to learn more about our products and engineering solutions.",
		"contactSection": "Contact Information",
		"contactSectionDescription": "Provide your personal information so we can follow up on your inquiry.",
		"companySection": "Company Information",
		"companySectionDescription": "Your organization details help us better understand and evaluate your inquiry.",
		"optional": "Optional",
		"fields": {
			"firstName": "First Name",
			"lastName": "Last Name",
			"email": "Email Address",
			"phone": "Phone Number",
			"companyName": "Company Name",
			"country": "Country",
			"jobTitle": "Job Title",
			"firstNamePlaceholder": "Enter your first name",
			"lastNamePlaceholder": "Enter your last name",
			"emailPlaceholder": "example@company.com",
			"phonePlaceholder": "Phone number with country code",
			"companyNamePlaceholder": "Your company or organization",
			"countryPlaceholder": "Country of operation",
			"jobTitlePlaceholder": "e.g. Procurement Manager",
			"product": "Product of Interest",
			"productPlaceholder": "Select a product",
			"quantity": "Required Quantity",
			"quantityPlaceholder": "Enter estimated quantity",
			"requestType": "Request Type",
			"requestTypePlaceholder": "Select request type"
		},
		"productSection": "Product Requirements",
		"productSectionDescription": "Select the product and provide some initial information about your requirements.",
		"requestTypes": {
			"quotation": "Request for Quotation",
			"technicalConsultation": "Technical Consultation",
			"productAvailability": "Product Availability",
			"other": "Other Inquiry"
		},
		"technicalSection": "Technical Requirements",
		"technicalSectionDescription": "Describe your technical specifications, standards, and operating conditions.",
		"technicalRequirements": "Technical Details and Project Requirements",
		"technicalRequirementsPlaceholder": "For example, specify required pressure and temperature ranges, capacity, process conditions, or applicable technical standards.",
		"technicalRequirementsHint": "Maximum 3,000 characters",
		"attachmentTitle": "File Attachments",
		"attachmentDescription": "You can attach a datasheet, technical drawing, or other documents related to your inquiry.",
		"attachFile": "Choose File",
		"removeAttachment": "Remove File",
		"attachmentSizeLimit": "Maximum file size: 5 MB. Accepted format: PDF.",
		"invalidFileType": "Only PDF files are allowed.",
		"fileTooLarge": "File size must not exceed 5 MB.",
		"continueWithoutAttachment": "Continue without attachment",
		"validationErrorToast": "The form is incomplete. Please review and correct the highlighted errors.",
		"dismissNotification": "Dismiss notification",
		"validationErrorToastTitle": "Please Review Your Inquiry",
		"validationSuccessTitle": "Validation Completed Successfully",
		"submitButton": "Submit request",
		"validationErrorTitle": "Please correct the following issues:",
		"validationSuccess": "Your information passed the required-field and format checks. This form is not connected to a submission service yet, so your inquiry has not been sent.",
		"validation": {
			"firstNameRequired": "First name is required.",
			"lastNameRequired": "Last name is required.",
			"emailRequired": "Email address is required.",
			"emailInvalid": "Please enter a valid email address.",
			"productRequired": "Please select a product.",
			"requestTypeRequired": "Please select a request type.",
			"quantityInvalid": "Quantity must be a positive whole number."
		},
		"submittingButton": "Submitting request...",
		"submissionSuccessTitle": "Request submitted",
		"submissionSuccess": "Your request has been submitted successfully. Reference code: {{referenceCode}}",
		"demoSubmissionSuccess": "Your request has been saved in this browser. This is a demo submission and has not been sent to the company. Demo reference code: {{referenceCode}}",
		"submissionErrorTitle": "Submission failed",
		"submissionError": "We couldn't submit your request. Please try again.",
		"confirmation": {
			"title": "Your request has been received",
			"description": "Your inquiry has been successfully submitted. Please keep your reference code for future follow-ups.",
			"demoTitle": "Your demo request has been saved",
			"demoDescription": "This request is saved only in this browser. It has not been sent to the company.",
			"referenceCodeLabel": "Your Reference Code",
			"copyButton": "Copy reference code",
			"copiedMessage": "Reference code copied successfully.",
			"copyErrorMessage": "Unable to copy the reference code. Please copy it manually.",
			"newRequestButton": "Submit another request"
		}
	},
	about: {
		"title": "About Us",
		"hero": {
			"eyebrow": "ABOUT ARTA ENGINEERING",
			"title": "Practical Engineering Support for Industrial Needs",
			"description": "We bring together industrial equipment supply, instrumentation, procurement, and project support to address technical and operational requirements.",
			"exploreServices": "Explore Our Services",
			"requestQuote": "Request a Quote"
		},
		"profile": {
			"eyebrow": "WHO WE ARE",
			"title": "Connecting Industrial Requirements with Practical Solutions",
			"description": "Arta Engineering focuses on industrial equipment supply, engineering support, and procurement coordination.",
			"supportingText": "Our areas of focus include industrial equipment, instrumentation and control, engineering solutions, procurement services, and industrial project support.",
			"imageAlt": "Engineer reviewing technical documents in an industrial facility"
		},
		"missionVision": {
			"eyebrow": "OUR PURPOSE",
			"title": "Our Mission & Vision",
			"missionTitle": "Our Mission",
			"missionDescription": "To make the process of identifying, evaluating, and sourcing industrial equipment more structured, transparent, and aligned with project requirements.",
			"visionTitle": "Our Vision",
			"visionDescription": "To provide a dependable connection between industrial requirements and suitable equipment, procurement, and engineering support."
		},
		"values": {
			"eyebrow": "WHAT GUIDES US",
			"title": "The Principles Behind Our Work",
			"description": "Our approach is guided by principles that support clear communication, informed decisions, and practical industrial solutions.",
			"items": {
				"technicalClarity": {
					"title": "Technical Clarity",
					"description": "Understanding technical requirements and communicating relevant information clearly."
				},
				"qualityFocus": {
					"title": "Quality Focus",
					"description": "Giving careful attention to product specifications, standards, and project requirements."
				},
				"reliability": {
					"title": "Reliability",
					"description": "Building trust through consistent communication and responsible coordination."
				},
				"collaboration": {
					"title": "Collaboration",
					"description": "Working closely with clients to understand their needs and identify suitable solutions."
				}
			}
		}
	},
	contactPage: {
		"hero": {
			"eyebrow": "GET IN TOUCH",
			"title": "Let's Discuss Your Industrial Requirements",
			"description": "Whether you need equipment supply, technical guidance, or engineering support, explore how Arta Engineering can support your industrial requirements.",
			"primaryCta": "Request a Quote",
			"secondaryCta": "Explore Our Services"
		},
		"inquiryOptions": {
			"eyebrow": "HOW CAN WE HELP?",
			"title": "Choose the Best Way to Get Started",
			"description": "Explore our services and products or submit a request to discuss your specific industrial requirements.",
			"items": {
				"quote": {
					"title": "Request a Quote",
					"description": "Submit your equipment requirements and request technical or commercial information.",
					"action": "Start Your Request"
				},
				"products": {
					"title": "Explore Products",
					"description": "Browse our industrial equipment categories and explore available product information.",
					"action": "View Products"
				},
				"services": {
					"title": "Explore Our Services",
					"description": "Learn more about our engineering, procurement, instrumentation, and project support capabilities.",
					"action": "View Services"
				}
			}
		},
		"tracking": {
			"eyebrow": "ALREADY SUBMITTED AN INQUIRY?",
			"title": "Check Your Inquiry Status",
			"description": "Use your tracking code and email address to view the latest status of your request.",
			"action": "Track Your Inquiry"
		},
		"form": {
			"eyebrow": "SEND US A MESSAGE",
			"title": "How Can We Help You?",
			"description": "Have a question or need technical consultation? Send us a message and our team will review your inquiry.",
			"fields": {
				"fullName": "Full Name",
				"email": "Email Address",
				"companyName": "Company Name",
				"subject": "Subject",
				"message": "Your Message"
			},
			"placeholders": {
				"fullName": "Enter your full name",
				"email": "name@company.com",
				"companyName": "Enter your company name",
				"subject": "What is your inquiry about?",
				"message": "Describe your inquiry..."
			},
			"submit": "Send Message",
			"submitting": "Sending...",
			"toast": {
				"demoTitle": "Demo Version",
				"demoMessage": "Request submission is unavailable in the Demo version.",
				"successTitle": "Message Received",
				"successMessage": "Your inquiry was received successfully. Your tracking code is {{trackingCode}}.",
				"errorTitle": "Submission Failed",
				"errorMessage": "We couldn't submit your message. Please try again.",
				"rateLimited": "Too many requests. Please try again later.",
				"close": "Dismiss notification"
			},
			"confirmation": {
				"title": "Your Inquiry Has Been Received",
				"description": "Keep your tracking code safe. You will need it and your email address to check your inquiry status.",
				"trackingCode": "Your Tracking Code",
				"copy": "Copy Tracking Code",
				"copied": "Copied",
				"copyError": "Unable to copy the tracking code.",
				"trackInquiry": "Track Your Inquiry"
			}
		}
	},
	trackingPage: {
		"hero": {
			"eyebrow": "INQUIRY TRACKING",
			"title": "Track Your Inquiry",
			"description": "Enter your tracking code and email address to view the latest status of your inquiry."
		},
		"form": {
			"title": "Find Your Inquiry",
			"description": "Please provide the tracking code and the email address used when submitting your inquiry.",
			"trackingCode": "Tracking Code",
			"trackingCodePlaceholder": "ART-CI-2026-...",
			"email": "Email Address",
			"emailPlaceholder": "name@example.com",
			"submit": "Track Inquiry",
			"submitting": "Checking..."
		},
		"errors": {
			"notFound": "We couldn't find an inquiry matching the provided tracking code and email address. Please check your information and try again.",
			"rateLimited": "Too many attempts. Please try again later.",
			"generic": "Something went wrong while retrieving your inquiry. Please try again."
		},
		"result": {
			"title": "Inquiry Details",
			"trackingCode": "Tracking Reference",
			"currentStatus": "Current Status",
			"createdAt": "Submitted On",
			"updatedAt": "Last Updated",
			"history": "Status History"
		},
		"statuses": {
			"RECEIVED": "Request Received",
			"UNDER_REVIEW": "Under Review",
			"REPLIED": "Response Sent",
			"CLOSED": "Inquiry Closed"
		},
		"demo": {
			"title": "Demo Version",
			"message": "Inquiry tracking is unavailable in the Demo version.",
			"close": "Dismiss notification"
		}
	},
	adminActionPage: {
		"title": "Manage Contact Inquiry",
		"description": "Review the inquiry details and choose an appropriate status.",
		"loading": "Verifying the secure action link...",
		"inquiry": {
			"title": "Inquiry Details",
			"trackingCode": "Tracking Reference",
			"customer": "Customer",
			"subject": "Subject",
			"currentStatus": "Current Status"
		},
		"status": {
			"label": "Select New Status",
			"RECEIVED": "Request Received",
			"UNDER_REVIEW": "Under Review",
			"REPLIED": "Response Sent",
			"CLOSED": "Inquiry Closed"
		},
		"confirmation": {
			"title": "Confirm Status Update",
			"description": "Are you sure you want to change the inquiry status?",
			"confirm": "Confirm Update",
			"cancel": "Cancel",
			"updating": "Updating Status..."
		},
		"success": {
			"title": "Status Updated",
			"message": "The inquiry status has been successfully updated.",
			"nextEmail": "A new management email with an updated action link will be sent for the next step.",
			"closed": "This inquiry has been closed. No further actions are available."
		},
		"errors": {
			"invalidLink": "This management link is invalid or has expired.",
			"alreadyUsed": "This management link has already been used. Please use the latest link from your email.",
			"invalidTransition": "The requested status change is not allowed.",
			"rateLimited": "Too many attempts. Please try again later.",
			"generic": "Something went wrong. Please try again."
		},
		"demo": {
			"title": "Demo Version",
			"message": "Inquiry management is unavailable in the Demo version. No changes have been made.",
			"close": "Dismiss notification"
		},
		"actions": {
			"submit": "Continue",
			"retry": "Try Again",
			"backToHome": "Back to Home"
		}
	},
	adminDashboard: {
		"brand": "ARTA ENGINEERING",
		"brandSubtitle": "Administration Portal",
		"login": {
			"title": "Admin Sign In",
			"description": "Sign in to access the Arta Engineering administration dashboard.",
			"email": "Email Address",
			"emailPlaceholder": "admin@example.com",
			"password": "Password",
			"passwordPlaceholder": "Enter your password",
			"showPassword": "Show password",
			"hidePassword": "Hide password",
			"submit": "Sign In",
			"submitting": "Signing in...",
			"backToWebsite": "Back to Website",
			"invalidCredentials": "The email address or password is incorrect.",
			"rateLimited": "Too many login attempts. Please try again later.",
			"genericError": "Something went wrong. Please try again."
		},
		"common": {
			"loading": "Loading...",
			"retry": "Try Again",
			"cancel": "Cancel",
			"close": "Close",
			"save": "Save Changes",
			"saving": "Saving...",
			"search": "Search",
			"logout": "Sign Out",
			"loggingOut": "Signing out...",
			"language": "Language",
			"english": "English",
			"persian": "Persian"
		},
		"navigation": {
			"overview": "Overview",
			"quoteRequests": "Quote Requests",
			"contactInquiries": "Contact Inquiries",
			"settings": "Settings"
		},
		"overview": {
			"title": "Overview",
			"welcome": "Welcome back",
			"description": "Here is an overview of your website activity.",
			"totalRequests": "Total Quote Requests",
			"newRequests": "New Requests",
			"underReview": "Under Review",
			"quoted": "Quoted",
			"closed": "Closed",
			"recentRequests": "Recent Quote Requests",
			"viewAll": "View All",
			"noRecentRequests": "There are no recent requests.",
			"loadError": "Unable to load dashboard information.",
			"contactInquiryStatistics": "Contact Inquiry Statistics",
			"totalContactInquiries": "Total Messages",
			"receivedInquiries": "Received",
			"underReviewInquiries": "Under Review",
			"repliedInquiries": "Replied",
			"closedInquiries": "Closed",
			"recentContactInquiries": "Recent Contact Inquiries",
			"noRecentContactInquiries": "No recent contact inquiries."
		},
		"quoteRequests": {
			"title": "Quote Requests",
			"description": "Review and manage customer quotation requests.",
			"searchPlaceholder": "Search by reference, customer, email or company...",
			"searchLabel": "Search quote requests",
			"statusFilter": "Filter by Status",
			"allStatuses": "All Statuses",
			"columns": {
				"reference": "Reference",
				"customer": "Customer",
				"email": "Email",
				"product": "Product",
				"requestType": "Request Type",
				"quantity": "Quantity",
				"status": "Status",
				"date": "Submitted",
				"actions": "Actions"
			},
			"emptyTitle": "No Quote Requests Found",
			"emptyDescription": "There are no requests matching your search or selected filters.",
			"clearFilters": "Clear Filters",
			"showing": "Showing {{from}}–{{to}} of {{total}} requests",
			"previousPage": "Previous Page",
			"nextPage": "Next Page",
			"page": "Page {{page}} of {{totalPages}}",
			"loadError": "Unable to load quote requests."
		},
		"contactInquiries": {
			"title": "Contact Inquiries",
			"description": "Review and manage messages submitted through the contact form.",
			"searchPlaceholder": "Search by tracking code, name, email, company or subject...",
			"searchLabel": "Search contact inquiries",
			"statusFilter": "Filter by Status",
			"allStatuses": "All Statuses",
			"columns": {
				"trackingCode": "Tracking Code",
				"sender": "Sender",
				"email": "Email",
				"company": "Company",
				"subject": "Subject",
				"status": "Status",
				"date": "Received"
			},
			"emptyTitle": "No Contact Inquiries Found",
			"emptyDescription": "There are no messages matching your search or selected filters.",
			"clearFilters": "Clear Filters",
			"showing": "Showing {{from}}–{{to}} of {{total}} messages",
			"previousPage": "Previous Page",
			"nextPage": "Next Page",
			"loadError": "Unable to load contact inquiries."
		},
		"requestDetails": {
			"title": "Quote Request Details",
			"customerInformation": "Customer Information",
			"productInformation": "Product Information",
			"technicalRequirements": "Technical Requirements",
			"attachments": "File Attachments",
			"statusHistory": "Status History",
			"referenceCode": "Reference Code",
			"firstName": "First Name",
			"lastName": "Last Name",
			"email": "Email Address",
			"phone": "Phone Number",
			"companyName": "Company Name",
			"country": "Country",
			"jobTitle": "Job Title",
			"product": "Product",
			"category": "Category",
			"quantity": "Quantity",
			"requestType": "Request Type",
			"locale": "Submission Language",
			"submittedAt": "Submitted At",
			"updatedAt": "Last Updated",
			"noValue": "Not provided",
			"noAttachments": "No files attached.",
			"download": "Download PDF",
			"downloading": "Downloading...",
			"fromStatus": "Previous Status",
			"toStatus": "New Status",
			"changedBy": "Changed By",
			"changeSource": "Source",
			"changeDate": "Date",
			"system": "System",
			"admin": "Administrator",
			"notFound": "The requested quote request could not be found.",
			"loadError": "Unable to load request details.",
			"downloadError": "Unable to download the attachment."
		},
		"status": {
			"NEW": "New",
			"UNDER_REVIEW": "Under Review",
			"QUOTED": "Quoted",
			"CLOSED": "Closed",
			"RECEIVED": "Received",
			"REPLIED": "Replied"
		},
		"requestTypes": {
			"QUOTATION": "Quotation",
			"TECHNICAL_CONSULTATION": "Technical Consultation",
			"PRODUCT_AVAILABILITY": "Product Availability",
			"OTHER": "Other"
		},
		"actions": {
			"viewDetails": "View Details",
			"updateStatus": "Update Status",
			"confirmUpdate": "Confirm Update",
			"statusUpdated": "Request status updated successfully.",
			"invalidTransition": "This status transition is not allowed.",
			"statusConflict": "The request was updated by another operation. Please refresh and try again.",
			"updateError": "Unable to update request status."
		},
		"errors": {
			"unauthorized": "Your session has expired. Please sign in again.",
			"forbidden": "You do not have permission to access this resource.",
			"notFound": "The requested resource could not be found.",
			"rateLimited": "Too many requests. Please try again later.",
			"generic": "An unexpected error occurred. Please try again."
		},
		"contactInquiryDetails": {
			"title": "Contact Inquiry Details",
			"notFound": "The requested contact inquiry was not found.",
			"loadError": "Unable to load contact inquiry details.",
			"trackingCode": "Tracking Code",
			"senderInformation": "Sender Information",
			"fullName": "Full Name",
			"email": "Email",
			"companyName": "Company",
			"locale": "Language",
			"messageInformation": "Message Information",
			"subject": "Subject",
			"messageContent": "Message Content",
			"statusHistory": "Status History",
			"noValue": "Not provided",
			"historyActors": {
				"SYSTEM": "System",
				"ADMIN_EMAIL_LINK": "Secure email action link",
				"ADMIN_DASHBOARD": "Admin Dashboard"
			},
			"submittedAt": "Received At",
			"updatedAt": "Last Updated"
		}
	},
	language: {
		"label": "Change language",
		"english": "English",
		"persian": "فارسی",
		"switchToEnglish": "Switch language to English",
		"switchToPersian": "Switch language to Persian"
	},
	navigation: {
		"primary": "Main Navigation",
		"about": "About",
		"services": "Services",
		"industries": "Industries",
		"products": "Products",
		"projects": "Projects",
		"contact": "Contact",
		"requestQuote": "Request a Quote",
		"openMenu": "Open navigation menu",
		"closeMenu": "Close navigation menu"
	},
	servicesList: {
		"equipmentSupply": "Industrial Equipment Supply",
		"instrumentation": "Instrumentation & Control",
		"engineering": "Engineering Solutions",
		"procurement": "Procurement Services",
		"projectSupport": "Industrial Project Support"
	},
	footer: {
		"description": "Industrial equipment supply, engineering support, and procurement solutions for critical industries.",
		"quickLinks": "Quick Links",
		"services": "Our Services",
		"contact": "Contact Information",
		"email": "Email",
		"phone": "Phone",
		"social": "Social Media",
		"demoNotice": "Illustrative contact details for this concept project.",
		"copyright": "© {{year}} Arta Engineering. All rights reserved."
	},
	placeholder: { "description": "This section is currently under development. Please check back later." },
	notFound: {
		"title": "Page Not Found",
		"description": "The page you are looking for does not exist.",
		"home": "Back to Home"
	}
};
var common_default = {
	brand: {
		"name": "ARTA ENGINEERING",
		"tagline": "مهندسی برای تداوم و اطمینان در عملیات صنعتی"
	},
	home: {
		"eyebrow": "مهندسی صنعتی و تأمین تجهیزات تخصصی",
		"title": "تأمین تجهیزات و راهکارهای مهندسی برای صنایع زیرساختی",
		"description": "ارائه تجهیزات صنعتی، پشتیبانی مهندسی و راهکارهای تأمین تخصصی برای نیازهای پیچیده صنایع.",
		"exploreCapabilities": "آشنایی با توانمندی‌های ما",
		"capabilitiesLabel": "توانمندی‌های مهندسی",
		"highlights": {
			"engineeringSupport": "پشتیبانی مهندسی",
			"technicalEvaluation": "ارزیابی فنی",
			"equipmentSourcing": "تأمین تجهیزات"
		}
	},
	companyIntroduction: {
		"eyebrow": "درباره آرتا انجینیرینگ",
		"title": "فراتر از تأمین تجهیزات، با رویکرد مهندسی",
		"description": "عملیات صنعتی تنها به دسترسی به تجهیزات نیاز ندارد؛ انتخاب آگاهانه، ارزیابی فنی و هماهنگی قابل اتکا در فرآیند تأمین نیز اهمیت دارد.",
		"supportingText": "آرتا انجینیرینگ با پیوند دادن تأمین تجهیزات و پشتیبانی مهندسی، به سازمان‌ها کمک می‌کند راهکارهایی متناسب با نیازهای عملیاتی خود انتخاب کنند.",
		"cta": "آشنایی بیشتر با ما",
		"imageAlt": "مهندس صنعتی در حال بررسی تجهیزات مکانیکی در یک محیط صنعتی"
	},
	coreServices: {
		"eyebrow": "خدمات اصلی ما",
		"title": "توانمندی‌های مهندسی برای عملیات صنعتی",
		"description": "از تأمین تجهیزات تخصصی تا ارائه پشتیبانی مهندسی، راهکارهایی متناسب با نیازهای صنایع و پروژه‌های زیرساختی ارائه می‌کنیم.",
		"learnMore": "مشاهده خدمات",
		"items": {
			"equipmentSupply": { "description": "تأمین پمپ‌ها، شیرآلات، تجهیزات کنترل جریان و تجهیزات مکانیکی و الکتریکی متناسب با نیازهای صنعتی." },
			"instrumentation": { "description": "تجهیزات اندازه‌گیری فشار، دما، جریان و سطح، همراه با حسگرها و راهکارهای کنترل صنعتی." },
			"engineering": { "description": "مشاوره فنی، انتخاب تجهیزات، پشتیبانی مهندسی و آماده‌سازی مستندات فنی برای نیازهای پروژه." },
			"procurement": { "description": "شناسایی منابع تأمین، ارزیابی فنی، هماهنگی با تأمین‌کنندگان و پشتیبانی فرآیند تدارکات." },
			"projectSupport": { "description": "هماهنگی فنی، مستندسازی تجهیزات، پشتیبانی تأمین پروژه و کمک به خدمات پس از فروش." }
		}
	},
	industries: {
		"eyebrow": "صنایع تحت پوشش",
		"title": "راهکارهای مهندسی برای صنایع مختلف",
		"description": "از صنایع نفت و گاز تا تولید انرژی و صنایع تولیدی، راهکارهایی متناسب با نیازهای عملیاتی و زیرساختی ارائه می‌کنیم.",
		"explore": "مشاهده حوزه فعالیت",
		"items": {
			"oilGas": {
				"title": "نفت و گاز",
				"description": "پشتیبانی از نیازهای عملیاتی بالادستی، میان‌دستی و پایین‌دستی با تأمین تجهیزات و راهکارهای مهندسی.",
				"imageAlt": "تأسیسات صنعتی نفت و گاز و تجهیزات فرایندی"
			},
			"petrochemical": {
				"title": "پتروشیمی",
				"description": "تأمین تجهیزات فرایندی، ابزار دقیق و پشتیبانی مهندسی برای واحدهای پتروشیمی.",
				"imageAlt": "برج‌ها و تجهیزات فرایندی یک مجتمع پتروشیمی"
			},
			"powerGeneration": {
				"title": "تولید انرژی",
				"description": "تجهیزات مکانیکی، الکتریکی و ابزار دقیق برای نیروگاه‌ها و تأسیسات تولید انرژی.",
				"imageAlt": "توربین و تجهیزات یک نیروگاه صنعتی"
			},
			"waterWastewater": {
				"title": "آب و فاضلاب",
				"description": "تجهیزات کنترل جریان، پمپاژ و ابزار دقیق برای تأسیسات آب، تصفیه و فاضلاب.",
				"imageAlt": "تأسیسات صنعتی تصفیه آب و فاضلاب"
			},
			"manufacturing": {
				"title": "صنایع تولیدی",
				"description": "تأمین تجهیزات و پشتیبانی فنی برای خطوط تولید و واحدهای صنعتی.",
				"imageAlt": "خط تولید و ماشین‌آلات یک کارخانه صنعتی"
			}
		}
	},
	featuredProducts: {
		"eyebrow": "محصولات منتخب",
		"title": "تجهیزات صنعتی منتخب برای عملیات حیاتی",
		"description": "مجموعه‌ای از تجهیزات صنعتی و ابزار دقیق برای پاسخ‌گویی به نیازهای تخصصی صنایع و زیرساخت‌ها.",
		"viewAll": "مشاهده همه محصولات",
		"viewDetails": "مشاهده مشخصات محصول",
		"categories": {
			"pumps": "پمپ‌ها",
			"valves": "شیرآلات",
			"instrumentation": "ابزار دقیق",
			"electricalEquipment": "تجهیزات الکتریکی"
		},
		"items": {
			"centrifugalPump": {
				"title": "پمپ سانتریفیوژ صنعتی",
				"description": "پمپ‌های سانتریفیوژ برای انتقال سیالات در فرایندها و تأسیسات صنعتی."
			},
			"gateValve": {
				"title": "شیر کشویی صنعتی",
				"description": "شیرآلات صنعتی برای قطع و وصل جریان در سامانه‌های انتقال سیال."
			},
			"pressureTransmitter": {
				"title": "ترانسمیتر فشار",
				"description": "تجهیز اندازه‌گیری و انتقال اطلاعات فشار در سامانه‌های فرایندی."
			},
			"flowMeter": {
				"title": "فلومتر الکترومغناطیسی",
				"description": "تجهیز اندازه‌گیری جریان سیالات رسانا در خطوط و تأسیسات صنعتی."
			},
			"electricMotor": {
				"title": "الکتروموتور صنعتی",
				"description": "موتورهای الکتریکی برای راه‌اندازی تجهیزات و ماشین‌آلات صنعتی."
			},
			"temperatureSensor": {
				"title": "حسگر دمای صنعتی",
				"description": "تجهیزات سنجش دما برای پایش شرایط حرارتی در فرایندهای صنعتی."
			}
		},
		"detail": {
			"eyebrow": "جزئیات محصول",
			"overview": "معرفی محصول",
			"requestQuote": "درخواست استعلام این محصول",
			"backToProducts": "بازگشت به محصولات",
			"notFound": "محصول موردنظر پیدا نشد."
		}
	},
	featuredProjects: {
		"eyebrow": "پروژه‌های منتخب",
		"title": "مطالعات موردی در حوزه مهندسی صنعتی",
		"description": "نمونه‌هایی مفهومی از رویکرد مهندسی، انتخاب تجهیزات و راهکارهای تأمین برای نیازهای مختلف صنایع.",
		"caseStudyLabel": "مطالعه موردی مفهومی",
		"exploreCaseStudy": "مشاهده مطالعه موردی",
		"viewAll": "مشاهده همه پروژه‌ها",
		"items": {
			"waterPumping": {
				"title": "سامانه پمپاژ آب صنعتی",
				"cardDescription": "مطالعه‌ای مفهومی درباره انتخاب و تأمین تجهیزات یک سامانه پمپاژ آب برای تأسیسات صنعتی.",
				"overview": "این سناریوی مفهومی، طراحی بسته تأمین تجهیزات برای یک سامانه پمپاژ آب صنعتی را بررسی می‌کند. تمرکز اصلی بر انتخاب تجهیزات مکانیکی، هماهنگی اجزا و تطبیق تجهیزات با نیازهای عملیاتی است.",
				"scope": "بررسی نیازهای سامانه، انتخاب پمپ‌های مناسب، تعیین تجهیزات محرک، شناسایی شیرآلات موردنیاز و هماهنگی ابزار دقیق مرتبط.",
				"challenges": "هماهنگی عملکرد پمپ‌ها با شرایط عملیاتی، انتخاب تجهیزات سازگار با یکدیگر و فراهم کردن امکان پایش و کنترل جریان در سامانه.",
				"solution": "پیشنهاد یک بسته یکپارچه شامل پمپ، الکتروموتور، شیرآلات و تجهیزات اندازه‌گیری. انتخاب تجهیزات بر اساس نیازهای عملیاتی تعریف‌شده و بررسی سازگاری فنی اجزا انجام می‌شود.",
				"coverAlt": "تأسیسات پمپاژ آب صنعتی و تجهیزات انتقال سیال",
				"gallery": {
					"main": "مجموعه پمپ‌های سانتریفیوژ در یک تأسیسات صنعتی",
					"detail": "جزئیات تجهیزات انتقال و کنترل جریان آب"
				},
				"equipment": {
					"centrifugalPumps": "پمپ‌های سانتریفیوژ صنعتی",
					"electricMotors": "الکتروموتورهای صنعتی",
					"isolationValves": "شیرآلات قطع و وصل",
					"flowMeters": "فلومترهای صنعتی",
					"pressureTransmitters": "ترانسمیترهای فشار"
				}
			},
			"flowControl": {
				"title": "تأمین تجهیزات کنترل جریان",
				"cardDescription": "سناریویی مفهومی برای انتخاب و تأمین شیرآلات و تجهیزات کنترل جریان در خطوط فرایندی.",
				"overview": "این مطالعه موردی به یک سناریوی فرضی تأمین تجهیزات کنترل جریان برای خطوط لوله صنعتی می‌پردازد. هدف، نمایش فرآیند بررسی نیازها، انتخاب تجهیزات و هماهنگی فنی اجزای بسته تأمین است.",
				"scope": "بررسی مشخصات خطوط فرایندی، شناسایی نوع شیرآلات، انتخاب تجهیزات کنترلی و آماده‌سازی اطلاعات فنی موردنیاز برای تأمین.",
				"challenges": "تطبیق نوع شیر با شرایط فرایند، بررسی سازگاری تجهیزات کنترلی و اطمینان از هماهنگی مشخصات فنی در مجموعه تجهیزات.",
				"solution": "تهیه یک بسته پیشنهادی شامل شیرآلات صنعتی، تجهیزات محرک و ابزارهای پایش فشار، همراه با بررسی فنی مشخصات و مستندات تأمین.",
				"coverAlt": "مجموعه شیرآلات صنعتی و خطوط لوله فرایندی",
				"gallery": {
					"main": "شیرآلات کنترل جریان در خطوط صنعتی",
					"detail": "جزئیات شیرآلات و اتصالات خطوط فرایندی"
				},
				"equipment": {
					"controlValves": "شیرهای کنترل صنعتی",
					"gateValves": "شیرهای کشویی",
					"actuators": "عملگرهای صنعتی",
					"pressureInstruments": "تجهیزات اندازه‌گیری فشار"
				}
			},
			"instrumentation": {
				"title": "بسته تجهیزات ابزار دقیق صنعتی",
				"cardDescription": "مطالعه‌ای مفهومی درباره انتخاب و هماهنگی تجهیزات اندازه‌گیری برای یک سامانه فرایندی.",
				"overview": "این سناریو بر طراحی یک بسته مفهومی تجهیزات ابزار دقیق برای پایش شرایط عملیاتی در یک واحد فرایندی تمرکز دارد. انتخاب تجهیزات متناسب با نیازهای اندازه‌گیری و هماهنگی اطلاعات فنی اجزا، محور اصلی این مطالعه است.",
				"scope": "شناسایی نقاط موردنیاز برای اندازه‌گیری، انتخاب تجهیزات فشار و دما، بررسی راهکارهای اندازه‌گیری جریان و تهیه مستندات فنی.",
				"challenges": "انتخاب ابزار دقیق متناسب با هر پارامتر، سازگاری تجهیزات با شرایط فرایندی و یکپارچگی اطلاعات موردنیاز برای نصب و بهره‌برداری.",
				"solution": "پیشنهاد یک بسته متناسب از ترانسمیترهای فشار، حسگرهای دما و تجهیزات اندازه‌گیری جریان، همراه با فهرست تجهیزات و مستندات فنی موردنیاز.",
				"coverAlt": "مجموعه تجهیزات ابزار دقیق و ترانسمیترهای صنعتی",
				"gallery": {
					"main": "تجهیزات اندازه‌گیری فشار در واحد فرایندی",
					"detail": "نمونه تجهیزات سنجش دما و جریان صنعتی"
				},
				"equipment": {
					"pressureTransmitters": "ترانسمیترهای فشار",
					"temperatureSensors": "حسگرهای دمای صنعتی",
					"flowMeters": "فلومترهای صنعتی",
					"signalAccessories": "تجهیزات جانبی و اتصالات ابزار دقیق"
				}
			}
		}
	},
	projectsPage: {
		"eyebrow": "مجموعه مطالعات مهندسی",
		"title": "مروری بر مطالعات موردی مهندسی صنعتی",
		"description": "در این بخش، سناریوهای مفهومی در زمینه تأمین تجهیزات صنعتی، راهکارهای کنترل جریان و بسته‌های ابزار دقیق را بررسی می‌کنیم."
	},
	projectDetail: {
		"eyebrow": "مطالعه موردی مفهومی",
		"conceptNotice": "این محتوا یک سناریوی مفهومی برای نمایش در پورتفولیو است و به معنای اجرای واقعی پروژه یا سابقه کاری یک شرکت نیست.",
		"industry": "صنعت مرتبط",
		"overview": "معرفی پروژه",
		"scope": "محدوده پروژه",
		"challenges": "چالش‌ها",
		"proposedSolution": "راهکار پیشنهادی",
		"equipmentInvolved": "تجهیزات مورد استفاده",
		"gallery": "گالری پروژه",
		"relatedServices": "خدمات مرتبط",
		"backToProjects": "بازگشت به پروژه‌ها",
		"notFound": "مطالعه موردی موردنظر پیدا نشد."
	},
	ourApproach: {
		"eyebrow": "رویکرد همکاری ما",
		"title": "فرآیندی ساختاریافته برای راهکارهای صنعتی",
		"description": "از شناخت نیازهای عملیاتی تا تأمین تجهیزات و پشتیبانی، هر مرحله با تمرکز بر الزامات فنی و نیازهای پروژه دنبال می‌شود.",
		"stepsLabel": "مراحل فرآیند همکاری",
		"steps": {
			"requirements": {
				"title": "شناخت نیازها",
				"description": "بررسی نیازهای عملیاتی، شرایط فرایند و محدوده مورد انتظار پروژه برای تعریف الزامات تأمین."
			},
			"evaluation": {
				"title": "ارزیابی فنی",
				"description": "بررسی مشخصات و تطبیق گزینه‌های تجهیزات با الزامات فنی و شرایط بهره‌برداری."
			},
			"sourcing": {
				"title": "تأمین تجهیزات",
				"description": "شناسایی گزینه‌های تأمین، هماهنگی با تأمین‌کنندگان و بررسی مستندات فنی موردنیاز."
			},
			"delivery": {
				"title": "تحویل و پشتیبانی",
				"description": "هماهنگی مراحل تحویل و ارائه پیگیری و پشتیبانی فنی متناسب با محدوده همکاری."
			}
		}
	},
	finalCta: {
		"eyebrow": "برای شروع همکاری آماده‌اید؟",
		"title": "به دنبال راهکار مناسب برای نیازهای صنعتی خود هستید؟",
		"description": "نیازهای فنی پروژه خود را با ما در میان بگذارید تا مسیر مناسب برای انتخاب و تأمین تجهیزات بررسی شود.",
		"button": "درخواست استعلام"
	},
	productsPage: {
		"eyebrow": "کاتالوگ محصولات",
		"title": "تجهیزات و محصولات صنعتی",
		"description": "مجموعه‌ای از تجهیزات صنعتی و ابزار دقیق برای پاسخ‌گویی به نیازهای تخصصی صنایع و تأسیسات زیرساختی.",
		"searchPlaceholder": "جست‌وجوی نام محصول یا دسته‌بندی...",
		"searchLabel": "جست‌وجوی محصولات",
		"filters": {
			"label": "دسته‌بندی محصولات",
			"all": "همه محصولات"
		},
		"sort": {
			"label": "مرتب‌سازی",
			"featured": "محصولات منتخب",
			"nameAsc": "نام محصول: الف تا ی",
			"nameDesc": "نام محصول: ی تا الف"
		},
		"resultsCount": "تعداد محصولات: {{count}}",
		"emptyTitle": "محصولی پیدا نشد",
		"emptyDescription": "محصولی مطابق جست‌وجو یا فیلتر انتخاب‌شده پیدا نکردیم.",
		"resetFilters": "حذف فیلترها"
	},
	productDetail: {
		"eyebrow": "جزئیات محصول",
		"overview": "معرفی محصول",
		"technicalDescription": "توضیحات فنی",
		"keyFeatures": "ویژگی‌های محصول",
		"specifications": "مشخصات فنی",
		"downloadCatalog": "دریافت کاتالوگ محصول",
		"catalogFile": "فایل کاتالوگ PDF",
		"requestQuote": "درخواست استعلام این محصول",
		"backToProducts": "بازگشت به محصولات",
		"notFound": "محصول موردنظر پیدا نشد.",
		"specificationParameter": "پارامتر",
		"specificationValue": "مقدار",
		"items": {
			"centrifugalPump": {
				"technicalDescription": "پمپ سانتریفیوژ از جمله پمپ‌های دینامیکی است که با استفاده از پروانه دوار، انرژی را به سیال منتقل می‌کند. این سازوکار برای انتقال سیالات در بسیاری از فرایندها و تأسیسات صنعتی مورد استفاده قرار می‌گیرد.",
				"features": {
					"fluidTransfer": "قابل استفاده در کاربردهای انتقال سیالات در سامانه‌های فرایندی و تأسیسات صنعتی.",
					"operatingPrinciple": "عملکرد مبتنی بر انتقال انرژی از پروانه دوار به سیال.",
					"selectionFactors": "انتخاب پمپ مناسب مستلزم بررسی دبی، هد، ویژگی‌های سیال و شرایط عملیاتی است."
				},
				"specifications": {
					"flowRate": "دبی",
					"head": "ارتفاع پمپاژ",
					"operatingTemperature": "دمای کاری",
					"pressure": "فشار کاری",
					"connection": "سایز اتصال",
					"material": "جنس بدنه"
				}
			},
			"gateValve": {
				"technicalDescription": "شیر دروازه‌ای صنعتی نوعی شیر قطع و وصل است که با حرکت عمودی یک عضو مسدودکننده (Gate) مسیر جریان سیال را باز یا بسته می‌کند. این شیرها عمدتاً برای قطع کامل یا برقراری جریان در خطوط انتقال طراحی شده‌اند و معمولاً برای تنظیم پیوسته دبی مناسب نیستند.",
				"features": {
					"flowIsolation": "مناسب برای قطع و وصل کامل جریان در خطوط صنعتی",
					"lowFlowResistance": "افت فشار نسبتاً پایین در حالت کاملاً باز",
					"industrialApplications": "قابل استفاده در سیستم‌های انتقال آب، نفت، گاز و فرایندهای صنعتی، متناسب با طراحی و جنس شیر"
				},
				"specifications": {
					"sizeRange": "محدوده سایز",
					"pressureClass": "کلاس فشاری",
					"operatingTemperature": "دمای کاری",
					"bodyMaterial": "جنس بدنه",
					"endConnection": "نوع اتصال",
					"operation": "نوع عملکرد"
				}
			},
			"pressureTransmitter": {
				"technicalDescription": "ترانسمیتر فشار صنعتی ابزاری برای اندازه‌گیری فشار سیالات و تبدیل مقدار اندازه‌گیری‌شده به یک سیگنال الکتریکی استاندارد است. این سیگنال می‌تواند برای نمایش، پایش و کنترل فرایند در سیستم‌های اتوماسیون صنعتی مورد استفاده قرار گیرد. فناوری اندازه‌گیری، نوع خروجی و محدوده عملکرد دستگاه به مدل و پیکربندی انتخاب‌شده بستگی دارد.",
				"features": {
					"pressureMeasurement": "اندازه‌گیری پیوسته فشار سیالات در محدوده کاری تعریف‌شده برای دستگاه",
					"signalTransmission": "تبدیل فشار اندازه‌گیری‌شده به سیگنال الکتریکی برای انتقال اطلاعات به سیستم‌های کنترلی",
					"processIntegration": "قابلیت یکپارچه‌سازی با تجهیزات پایش، کنترل و اتوماسیون صنعتی، متناسب با نوع خروجی"
				},
				"specifications": {
					"measurementRange": "محدوده اندازه‌گیری فشار",
					"outputSignal": "سیگنال خروجی",
					"accuracy": "دقت اندازه‌گیری",
					"supplyVoltage": "ولتاژ تغذیه",
					"processConnection": "اتصال فرایندی",
					"wettedMaterial": "جنس قطعات در تماس با سیال"
				}
			},
			"flowMeter": {
				"technicalDescription": "فلومتر الکترومغناطیسی ابزاری برای اندازه‌گیری دبی حجمی مایعات رسانای الکتریکی است. این دستگاه با استفاده از میدان مغناطیسی و الکترودهای اندازه‌گیری، جریان عبوری از لوله را بر اساس اصل القای الکترومغناطیسی فارادی محاسبه می‌کند. از آنجا که در مسیر عبور سیال قطعات متحرک وجود ندارد، این فناوری برای بسیاری از کاربردهای صنعتی مناسب است؛ البته رسانایی سیال و سازگاری مواد سازنده با فرایند باید در انتخاب دستگاه در نظر گرفته شوند.",
				"features": {
					"conductiveLiquidMeasurement": "اندازه‌گیری دبی حجمی مایعات دارای رسانایی الکتریکی مناسب",
					"noMovingParts": "نبود قطعات متحرک در مسیر جریان و ایجاد افت فشار ناچیز در شرایط طراحی مناسب",
					"automationIntegration": "قابلیت اتصال به سامانه‌های پایش و کنترل صنعتی، متناسب با خروجی و پیکربندی دستگاه"
				},
				"specifications": {
					"flowVelocityRange": "محدوده سرعت جریان",
					"nominalSize": "قطر اسمی",
					"accuracy": "دقت اندازه‌گیری",
					"outputSignal": "سیگنال خروجی",
					"powerSupply": "ولتاژ تغذیه",
					"linerElectrodeMaterial": "جنس لاینر و الکترود"
				}
			},
			"electricMotor": {
				"technicalDescription": "الکتروموتور صنعتی دستگاهی الکترومکانیکی است که انرژی الکتریکی را به انرژی مکانیکی، معمولاً به شکل حرکت دورانی محور، تبدیل می‌کند. این تجهیزات برای راه‌اندازی ماشین‌آلات و سیستم‌های صنعتی مانند پمپ‌ها، فن‌ها، کمپرسورها و نوارهای نقاله به کار می‌روند. نوع موتور، توان، سرعت، ولتاژ تغذیه، روش خنک‌کاری و شرایط نصب باید بر اساس نیازهای عملیاتی و مشخصات سیستم انتخاب شوند.",
				"features": {
					"energyConversion": "تبدیل انرژی الکتریکی به حرکت مکانیکی برای به‌کارگیری در تجهیزات صنعتی",
					"industrialApplications": "قابل استفاده در کاربردهایی مانند پمپ‌ها، فن‌ها، کمپرسورها و سیستم‌های انتقال مواد",
					"systemIntegration": "قابلیت یکپارچه‌سازی با تجهیزات مکانیکی و سامانه‌های کنترل و راه‌اندازی صنعتی، متناسب با نوع موتور"
				},
				"specifications": {
					"ratedPower": "توان نامی",
					"ratedVoltage": "ولتاژ نامی",
					"frequency": "فرکانس",
					"ratedSpeed": "سرعت نامی",
					"protectionClass": "درجه حفاظت",
					"insulationClass": "کلاس عایق‌بندی"
				}
			},
			"temperatureSensor": {
				"technicalDescription": "سنسور دمای صنعتی یکی از تجهیزات اصلی اندازه‌گیری و پایش دما در فرایندهای صنعتی است. این حسگرها با استفاده از فناوری‌هایی مانند حسگر مقاومتی RTD یا ترموکوپل، تغییرات دما را به یک کمیت الکتریکی قابل اندازه‌گیری تبدیل می‌کنند. در فناوری RTD، مقاومت الکتریکی عنصر حسگر با تغییر دما تغییر می‌کند؛ درحالی‌که ترموکوپل با استفاده از اثر سیبک، ولتاژی متناسب با اختلاف دما ایجاد می‌کند. انتخاب نوع حسگر، جنس غلاف محافظ و اتصال فرایندی باید متناسب با شرایط عملیاتی انجام شود.",
				"features": {
					"measurementPrinciples": "پشتیبانی از فناوری‌های اندازه‌گیری RTD و Thermocouple متناسب با نیاز فرایند",
					"processMonitoring": "قابلیت پایش دمای تجهیزات و سیالات در کاربردهای مختلف صنعتی",
					"systemIntegration": "قابلیت اتصال به تجهیزات اندازه‌گیری، کنترل و اتوماسیون از طریق ورودی سازگار یا ترانسمیتر دما"
				},
				"specifications": {
					"sensorType": "نوع حسگر",
					"measurementRange": "محدوده اندازه‌گیری دما",
					"accuracyClass": "کلاس دقت",
					"wiringConfiguration": "آرایش سیم‌بندی",
					"sheathMaterial": "جنس غلاف محافظ",
					"processConnection": "اتصال فرایندی"
				}
			}
		}
	},
	servicesPage: {
		"hero": {
			"eyebrow": "خدمات مهندسی ما",
			"title": "خدمات و راهکارهای مهندسی برای صنایع",
			"description": "با خدمات مهندسی، تأمین تجهیزات، ابزار دقیق و کنترل، تدارکات صنعتی و پشتیبانی پروژه‌های صنعتی آشنا شوید.",
			"primaryCta": "درخواست استعلام قیمت",
			"secondaryCta": "مشاهده خدمات"
		},
		"catalog": {
			"eyebrow": "حوزه‌های خدماتی ما",
			"title": "خدمات تخصصی برای پشتیبانی از عملیات صنعتی",
			"description": "با پنج حوزه خدماتی ما، از تأمین تجهیزات صنعتی و ابزار دقیق تا راهکارهای مهندسی، تدارکات و پشتیبانی پروژه آشنا شوید."
		}
	},
	quotePage: {
		"eyebrow": "درخواست استعلام قیمت",
		"title": "بیایید درباره نیاز صنعتی شما صحبت کنیم",
		"description": "نیازهای فنی و عملیاتی خود را با ما در میان بگذارید. تیم ما درخواست شما را بررسی کرده و برای ارائه راهکار مناسب با شما ارتباط برقرار خواهد کرد.",
		"formTitle": "اطلاعات درخواست",
		"formDescription": "لطفاً اطلاعات زیر را تکمیل کنید تا بتوانیم درخواست شما را بهتر بررسی کنیم.",
		"requiredNote": "فیلدهای دارای علامت ستاره الزامی هستند.",
		"contactTitle": "در ارتباط باشیم",
		"contactDescription": "برای دریافت اطلاعات بیشتر درباره محصولات و راهکارهای مهندسی با ما در ارتباط باشید.",
		"contactSection": "اطلاعات تماس",
		"contactSectionDescription": "اطلاعات فردی خود را برای پیگیری درخواست وارد کنید.",
		"companySection": "اطلاعات شرکت",
		"companySectionDescription": "اطلاعات سازمانی به ما کمک می‌کند درخواست شما را بهتر ارزیابی کنیم.",
		"optional": "اختیاری",
		"fields": {
			"firstName": "نام",
			"lastName": "نام خانوادگی",
			"email": "آدرس ایمیل",
			"phone": "شماره تماس",
			"companyName": "نام شرکت",
			"country": "کشور",
			"jobTitle": "سمت شغلی",
			"firstNamePlaceholder": "نام خود را وارد کنید",
			"lastNamePlaceholder": "نام خانوادگی خود را وارد کنید",
			"emailPlaceholder": "example@company.com",
			"phonePlaceholder": "شماره تماس با کد کشور",
			"companyNamePlaceholder": "نام شرکت یا سازمان",
			"countryPlaceholder": "کشور محل فعالیت",
			"jobTitlePlaceholder": "مثلاً مدیر خرید یا مدیر فنی",
			"product": "محصول موردنظر",
			"productPlaceholder": "یک محصول را انتخاب کنید",
			"quantity": "تعداد موردنیاز",
			"quantityPlaceholder": "تعداد تقریبی را وارد کنید",
			"requestType": "نوع درخواست",
			"requestTypePlaceholder": "نوع درخواست خود را انتخاب کنید"
		},
		"productSection": "نیازمندی‌های محصول",
		"productSectionDescription": "محصول موردنظر و اطلاعات اولیه درخواست خود را مشخص کنید.",
		"requestTypes": {
			"quotation": "درخواست پیش‌فاکتور و قیمت",
			"technicalConsultation": "مشاوره فنی",
			"productAvailability": "بررسی موجودی محصول",
			"other": "سایر درخواست‌ها"
		},
		"technicalSection": "نیازهای فنی",
		"technicalSectionDescription": "مشخصات فنی، استانداردها و شرایط عملیاتی موردنیاز خود را توضیح دهید.",
		"technicalRequirements": "توضیحات فنی و نیازهای پروژه",
		"technicalRequirementsPlaceholder": "برای مثال، محدوده فشار و دما، ظرفیت موردنیاز، شرایط فرایندی یا استانداردهای فنی را شرح دهید.",
		"technicalRequirementsHint": "حداکثر ۳۰۰۰ کاراکتر",
		"attachmentTitle": "فایل‌های پیوست",
		"attachmentDescription": "در صورت نیاز می‌توانید دیتاشیت، نقشه فنی یا اسناد مرتبط با درخواست خود را ضمیمه کنید.",
		"attachFile": "انتخاب فایل",
		"removeAttachment": "حذف فایل",
		"attachmentSizeLimit": "حداکثر حجم فایل: ۵ مگابایت. فرمت مجاز: PDF.",
		"invalidFileType": "فقط فایل‌های PDF مجاز هستند.",
		"fileTooLarge": "حجم فایل نباید بیشتر از ۵ مگابایت باشد.",
		"continueWithoutAttachment": "ادامه بدون فایل پیوست",
		"validationErrorToast": "فرم کامل نیست. لطفاً خطاهای نمایش‌داده‌شده را اصلاح کنید.",
		"dismissNotification": "بستن اعلان",
		"validationErrorToastTitle": "فرم نیاز به اصلاح دارد",
		"validationSuccessTitle": "اعتبارسنجی با موفقیت انجام شد",
		"submitButton": "ثبت درخواست",
		"validationErrorTitle": "لطفاً موارد زیر را اصلاح کنید:",
		"validationSuccess": "اطلاعات واردشده از نظر فیلدهای الزامی و قالب داده‌ها بررسی شد. این فرم هنوز به سرویس ارسال متصل نیست؛ بنابراین هیچ درخواستی ارسال نشده است.",
		"validation": {
			"firstNameRequired": "وارد کردن نام الزامی است.",
			"lastNameRequired": "وارد کردن نام خانوادگی الزامی است.",
			"emailRequired": "وارد کردن آدرس ایمیل الزامی است.",
			"emailInvalid": "آدرس ایمیل واردشده معتبر نیست.",
			"productRequired": "انتخاب محصول الزامی است.",
			"requestTypeRequired": "انتخاب نوع درخواست الزامی است.",
			"quantityInvalid": "تعداد باید یک عدد صحیح و بزرگ‌تر از صفر باشد."
		},
		"submittingButton": "در حال ثبت درخواست...",
		"submissionSuccessTitle": "درخواست ثبت شد",
		"submissionSuccess": "درخواست شما با موفقیت ارسال شد. کد پیگیری: {{referenceCode}}",
		"demoSubmissionSuccess": "درخواست شما در این مرورگر ذخیره شد. این یک ثبت آزمایشی است و برای شرکت ارسال نشده است. کد پیگیری نمایشی: {{referenceCode}}",
		"submissionErrorTitle": "خطا در ثبت درخواست",
		"submissionError": "ثبت درخواست با مشکل مواجه شد. لطفاً دوباره تلاش کنید.",
		"confirmation": {
			"title": "درخواست شما دریافت شد",
			"description": "درخواست شما با موفقیت ارسال شد. لطفاً کد پیگیری را برای مراجعات بعدی نگهداری کنید.",
			"demoTitle": "درخواست آزمایشی شما ذخیره شد",
			"demoDescription": "این درخواست فقط در همین مرورگر ذخیره شده و برای شرکت ارسال نشده است.",
			"referenceCodeLabel": "کد پیگیری شما",
			"copyButton": "کپی کد پیگیری",
			"copiedMessage": "کد پیگیری با موفقیت کپی شد.",
			"copyErrorMessage": "کپی کد پیگیری انجام نشد. لطفاً آن را دستی کپی کنید.",
			"newRequestButton": "ثبت درخواست جدید"
		}
	},
	about: {
		"title": "درباره ما",
		"hero": {
			"eyebrow": "درباره آرتا مهندسی",
			"title": "پشتیبانی مهندسی کاربردی برای نیازهای صنعتی",
			"description": "ما تأمین تجهیزات صنعتی، ابزار دقیق، خدمات تدارکات و پشتیبانی پروژه را در کنار یکدیگر ارائه می‌کنیم تا به نیازهای فنی و عملیاتی پاسخ دهیم.",
			"exploreServices": "مشاهده خدمات ما",
			"requestQuote": "درخواست استعلام"
		},
		"profile": {
			"eyebrow": "ما چه کسانی هستیم؟",
			"title": "پیوند نیازهای صنعتی با راهکارهای کاربردی",
			"description": "تمرکز آرتا مهندسی بر تأمین تجهیزات صنعتی، پشتیبانی مهندسی و هماهنگی خدمات تدارکاتی است.",
			"supportingText": "حوزه‌های تمرکز ما شامل تجهیزات صنعتی، ابزار دقیق و کنترل، راهکارهای مهندسی، خدمات تدارکات و پشتیبانی پروژه‌های صنعتی است.",
			"imageAlt": "مهندس در حال بررسی اسناد فنی در یک محیط صنعتی"
		},
		"missionVision": {
			"eyebrow": "هدف و مسیر ما",
			"title": "مأموریت و چشم‌انداز ما",
			"missionTitle": "مأموریت ما",
			"missionDescription": "ایجاد فرایندی ساختارمند، شفاف و متناسب با نیازهای پروژه برای شناسایی، ارزیابی و تأمین تجهیزات صنعتی.",
			"visionTitle": "چشم‌انداز ما",
			"visionDescription": "ایجاد ارتباطی قابل اتکا میان نیازهای صنعتی و راهکارهای مناسب در حوزه تجهیزات، تدارکات و پشتیبانی مهندسی."
		},
		"values": {
			"eyebrow": "اصول راهنمای ما",
			"title": "اصولی که مسیر فعالیت ما را شکل می‌دهند",
			"description": "رویکرد ما بر پایه اصولی است که به ارتباط شفاف، تصمیم‌گیری آگاهانه و ارائه راهکارهای کاربردی صنعتی کمک می‌کنند.",
			"items": {
				"technicalClarity": {
					"title": "شفافیت فنی",
					"description": "درک دقیق نیازهای فنی و انتقال روشن و مؤثر اطلاعات مرتبط."
				},
				"qualityFocus": {
					"title": "تمرکز بر کیفیت",
					"description": "توجه دقیق به مشخصات محصولات، استانداردها و الزامات پروژه."
				},
				"reliability": {
					"title": "قابل اتکا بودن",
					"description": "ایجاد اعتماد از طریق ارتباط مستمر و هماهنگی مسئولانه."
				},
				"collaboration": {
					"title": "همکاری مؤثر",
					"description": "تعامل نزدیک با مشتریان برای شناخت نیازها و شناسایی راهکارهای مناسب."
				}
			}
		}
	},
	contactPage: {
		"hero": {
			"eyebrow": "ارتباط با آرتا مهندسی",
			"title": "بیایید درباره نیازهای صنعتی شما گفتگو کنیم",
			"description": "اگر به تأمین تجهیزات، راهنمایی فنی یا پشتیبانی مهندسی نیاز دارید، راهکارهای آرتا مهندسی را برای پاسخ‌گویی به نیازهای صنعتی خود بررسی کنید.",
			"primaryCta": "درخواست استعلام قیمت",
			"secondaryCta": "مشاهده خدمات مهندسی"
		},
		"inquiryOptions": {
			"eyebrow": "چگونه می‌توانیم کمک کنیم؟",
			"title": "مسیر مناسب برای شروع ارتباط را انتخاب کنید",
			"description": "خدمات و محصولات ما را بررسی کنید یا برای طرح نیازهای مشخص صنعتی خود درخواست ارسال کنید.",
			"items": {
				"quote": {
					"title": "درخواست استعلام قیمت",
					"description": "نیازهای تجهیزاتی خود را ثبت کنید و اطلاعات فنی یا تجاری موردنیاز را درخواست دهید.",
					"action": "ثبت درخواست"
				},
				"products": {
					"title": "بررسی محصولات",
					"description": "دسته‌بندی تجهیزات صنعتی و اطلاعات محصولات موجود در وب‌سایت را بررسی کنید.",
					"action": "مشاهده محصولات"
				},
				"services": {
					"title": "آشنایی با خدمات",
					"description": "با توانمندی‌های مهندسی، تدارکات، ابزار دقیق و پشتیبانی پروژه آشنا شوید.",
					"action": "مشاهده خدمات"
				}
			}
		},
		"tracking": {
			"eyebrow": "پیگیری درخواست ثبت‌شده",
			"title": "از آخرین وضعیت درخواست خود مطلع شوید",
			"description": "با استفاده از کد پیگیری و آدرس ایمیل خود، آخرین وضعیت درخواستتان را مشاهده کنید.",
			"action": "پیگیری درخواست"
		},
		"form": {
			"eyebrow": "ارسال پیام به ما",
			"title": "چگونه می‌توانیم به شما کمک کنیم؟",
			"description": "پرسشی دارید یا به مشاوره فنی نیازمندید؟ پیام خود را ارسال کنید تا تیم ما آن را بررسی کند.",
			"fields": {
				"fullName": "نام و نام خانوادگی",
				"email": "آدرس ایمیل",
				"companyName": "نام شرکت",
				"subject": "موضوع پیام",
				"message": "متن پیام"
			},
			"placeholders": {
				"fullName": "نام و نام خانوادگی خود را وارد کنید",
				"email": "name@company.com",
				"companyName": "نام شرکت خود را وارد کنید",
				"subject": "موضوع درخواست خود را مشخص کنید",
				"message": "پیام خود را اینجا بنویسید..."
			},
			"submit": "ارسال پیام",
			"submitting": "در حال ارسال...",
			"toast": {
				"demoTitle": "نسخه نمایشی",
				"demoMessage": "در نسخه Demo امکان ارسال درخواست وجود ندارد.",
				"successTitle": "پیام دریافت شد",
				"successMessage": "پیام شما با موفقیت دریافت شد. کد پیگیری شما {{trackingCode}} است.",
				"errorTitle": "ارسال ناموفق",
				"errorMessage": "در ارسال پیام مشکلی رخ داد. لطفاً دوباره تلاش کنید.",
				"rateLimited": "تعداد درخواست‌ها بیش از حد مجاز است. لطفاً کمی بعد دوباره تلاش کنید.",
				"close": "بستن اعلان"
			},
			"confirmation": {
				"title": "درخواست شما دریافت شد",
				"description": "کد پیگیری خود را نزد خود نگه دارید. برای مشاهده وضعیت درخواست، به این کد و آدرس ایمیل خود نیاز خواهید داشت.",
				"trackingCode": "کد پیگیری شما",
				"copy": "کپی کد پیگیری",
				"copied": "کپی شد",
				"copyError": "کپی کردن کد پیگیری امکان‌پذیر نبود.",
				"trackInquiry": "پیگیری درخواست"
			}
		}
	},
	trackingPage: {
		"hero": {
			"eyebrow": "پیگیری درخواست",
			"title": "وضعیت درخواست خود را پیگیری کنید",
			"description": "برای مشاهده آخرین وضعیت درخواست خود، کد پیگیری و آدرس ایمیل ثبت‌شده را وارد کنید."
		},
		"form": {
			"title": "جستجوی درخواست",
			"description": "لطفاً کد پیگیری و آدرس ایمیلی را که هنگام ثبت درخواست استفاده کرده‌اید وارد کنید.",
			"trackingCode": "کد پیگیری",
			"trackingCodePlaceholder": "ART-CI-2026-...",
			"email": "آدرس ایمیل",
			"emailPlaceholder": "name@example.com",
			"submit": "پیگیری درخواست",
			"submitting": "در حال بررسی..."
		},
		"errors": {
			"notFound": "درخواستی با کد پیگیری و آدرس ایمیل واردشده پیدا نشد. لطفاً اطلاعات خود را بررسی کنید.",
			"rateLimited": "تعداد تلاش‌ها بیش از حد مجاز است. لطفاً کمی بعد دوباره تلاش کنید.",
			"generic": "در دریافت اطلاعات درخواست مشکلی رخ داد. لطفاً دوباره تلاش کنید."
		},
		"result": {
			"title": "جزئیات درخواست",
			"trackingCode": "کد پیگیری",
			"currentStatus": "وضعیت فعلی",
			"createdAt": "تاریخ ثبت درخواست",
			"updatedAt": "آخرین به‌روزرسانی",
			"history": "تاریخچه وضعیت درخواست"
		},
		"statuses": {
			"RECEIVED": "درخواست دریافت شد",
			"UNDER_REVIEW": "در حال بررسی",
			"REPLIED": "پاسخ ارسال شد",
			"CLOSED": "درخواست بسته شد"
		},
		"demo": {
			"title": "نسخه نمایشی",
			"message": "امکان پیگیری درخواست‌ها در نسخه Demo وجود ندارد.",
			"close": "بستن اعلان"
		}
	},
	adminActionPage: {
		"title": "مدیریت درخواست تماس",
		"description": "جزئیات درخواست را بررسی کنید و وضعیت مناسب را انتخاب کنید.",
		"loading": "در حال بررسی اعتبار لینک مدیریتی...",
		"inquiry": {
			"title": "جزئیات درخواست",
			"trackingCode": "کد پیگیری",
			"customer": "نام مشتری",
			"subject": "موضوع",
			"currentStatus": "وضعیت فعلی"
		},
		"status": {
			"label": "وضعیت جدید را انتخاب کنید",
			"RECEIVED": "درخواست دریافت شد",
			"UNDER_REVIEW": "در حال بررسی",
			"REPLIED": "پاسخ ارسال شد",
			"CLOSED": "درخواست بسته شد"
		},
		"confirmation": {
			"title": "تأیید تغییر وضعیت",
			"description": "آیا از تغییر وضعیت این درخواست اطمینان دارید؟",
			"confirm": "تأیید و ثبت تغییر",
			"cancel": "انصراف",
			"updating": "در حال تغییر وضعیت..."
		},
		"success": {
			"title": "وضعیت با موفقیت تغییر کرد",
			"message": "وضعیت درخواست با موفقیت به‌روزرسانی شد.",
			"nextEmail": "برای مرحله بعد، یک ایمیل مدیریتی جدید حاوی لینک معتبر ارسال خواهد شد.",
			"closed": "این درخواست بسته شده است و امکان انجام عملیات دیگری وجود ندارد."
		},
		"errors": {
			"invalidLink": "این لینک مدیریتی نامعتبر است یا اعتبار آن به پایان رسیده است.",
			"alreadyUsed": "این لینک مدیریتی قبلاً استفاده شده است. لطفاً از آخرین لینک ارسال‌شده در ایمیل خود استفاده کنید.",
			"invalidTransition": "تغییر وضعیت درخواستی مجاز نیست.",
			"rateLimited": "تعداد تلاش‌ها بیش از حد مجاز است. لطفاً کمی بعد دوباره تلاش کنید.",
			"generic": "مشکلی رخ داده است. لطفاً دوباره تلاش کنید."
		},
		"demo": {
			"title": "نسخه نمایشی",
			"message": "مدیریت درخواست‌ها در نسخه Demo در دسترس نیست. هیچ تغییری در اطلاعات ایجاد نشده است.",
			"close": "بستن اعلان"
		},
		"actions": {
			"submit": "ادامه",
			"retry": "تلاش مجدد",
			"backToHome": "بازگشت به صفحه اصلی"
		}
	},
	adminDashboard: {
		"brand": "ARTA ENGINEERING",
		"brandSubtitle": "پنل مدیریت",
		"login": {
			"title": "ورود مدیر",
			"description": "برای دسترسی به داشبورد مدیریت آرتا انجینیرینگ وارد حساب خود شوید.",
			"email": "آدرس ایمیل",
			"emailPlaceholder": "admin@example.com",
			"password": "رمز عبور",
			"passwordPlaceholder": "رمز عبور خود را وارد کنید",
			"showPassword": "نمایش رمز عبور",
			"hidePassword": "مخفی کردن رمز عبور",
			"submit": "ورود به پنل مدیریت",
			"submitting": "در حال ورود...",
			"backToWebsite": "بازگشت به وب‌سایت",
			"invalidCredentials": "آدرس ایمیل یا رمز عبور صحیح نیست.",
			"rateLimited": "تعداد تلاش‌های ورود بیش از حد مجاز است. لطفاً کمی بعد دوباره تلاش کنید.",
			"genericError": "مشکلی رخ داده است. لطفاً دوباره تلاش کنید."
		},
		"common": {
			"loading": "در حال بارگذاری...",
			"retry": "تلاش مجدد",
			"cancel": "انصراف",
			"close": "بستن",
			"save": "ذخیره تغییرات",
			"saving": "در حال ذخیره...",
			"search": "جستجو",
			"logout": "خروج از حساب",
			"loggingOut": "در حال خروج...",
			"language": "زبان",
			"english": "انگلیسی",
			"persian": "فارسی"
		},
		"navigation": {
			"overview": "نمای کلی",
			"quoteRequests": "درخواست‌های پیش‌فاکتور",
			"contactInquiries": "درخواست‌های تماس",
			"settings": "تنظیمات"
		},
		"overview": {
			"title": "نمای کلی",
			"welcome": "خوش آمدید",
			"description": "در این بخش می‌توانید خلاصه‌ای از فعالیت‌های وب‌سایت را مشاهده کنید.",
			"totalRequests": "کل درخواست‌های پیش‌فاکتور",
			"newRequests": "درخواست‌های جدید",
			"underReview": "در حال بررسی",
			"quoted": "پیش‌فاکتور صادرشده",
			"closed": "درخواست‌های بسته‌شده",
			"recentRequests": "آخرین درخواست‌های پیش‌فاکتور",
			"viewAll": "مشاهده همه",
			"noRecentRequests": "درخواست جدیدی برای نمایش وجود ندارد.",
			"loadError": "دریافت اطلاعات داشبورد با مشکل مواجه شد.",
			"contactInquiryStatistics": "آمار پیام‌های تماس",
			"totalContactInquiries": "مجموع پیام‌ها",
			"receivedInquiries": "دریافت‌شده",
			"underReviewInquiries": "در حال بررسی",
			"repliedInquiries": "پاسخ داده‌شده",
			"closedInquiries": "بسته‌شده",
			"recentContactInquiries": "آخرین پیام‌های تماس",
			"noRecentContactInquiries": "پیام تماسی برای نمایش وجود ندارد."
		},
		"quoteRequests": {
			"title": "درخواست‌های پیش‌فاکتور",
			"description": "درخواست‌های مشتریان را بررسی و مدیریت کنید.",
			"searchPlaceholder": "جستجو بر اساس کد پیگیری، نام، ایمیل یا شرکت...",
			"searchLabel": "جستجوی درخواست‌ها",
			"statusFilter": "فیلتر بر اساس وضعیت",
			"allStatuses": "همه وضعیت‌ها",
			"columns": {
				"reference": "کد مرجع",
				"customer": "مشتری",
				"email": "ایمیل",
				"product": "محصول",
				"requestType": "نوع درخواست",
				"quantity": "تعداد",
				"status": "وضعیت",
				"date": "تاریخ ثبت",
				"actions": "عملیات"
			},
			"emptyTitle": "درخواستی پیدا نشد",
			"emptyDescription": "درخواستی مطابق عبارت جستجو یا فیلتر انتخاب‌شده وجود ندارد.",
			"clearFilters": "حذف فیلترها",
			"showing": "نمایش {{from}} تا {{to}} از {{total}} درخواست",
			"previousPage": "صفحه قبل",
			"nextPage": "صفحه بعد",
			"page": "صفحه {{page}} از {{totalPages}}",
			"loadError": "دریافت درخواست‌های پیش‌فاکتور با مشکل مواجه شد."
		},
		"contactInquiries": {
			"title": "پیام‌های تماس",
			"description": "مشاهده و مدیریت پیام‌های ارسال‌شده از طریق فرم تماس وب‌سایت.",
			"searchPlaceholder": "جست‌وجو بر اساس کد رهگیری، نام، ایمیل، شرکت یا موضوع...",
			"searchLabel": "جست‌وجوی پیام‌ها",
			"statusFilter": "فیلتر بر اساس وضعیت",
			"allStatuses": "همه وضعیت‌ها",
			"columns": {
				"trackingCode": "کد رهگیری",
				"sender": "فرستنده",
				"email": "ایمیل",
				"company": "شرکت",
				"subject": "موضوع",
				"status": "وضعیت",
				"date": "تاریخ دریافت"
			},
			"emptyTitle": "پیامی یافت نشد",
			"emptyDescription": "پیامی مطابق جست‌وجو یا فیلترهای انتخاب‌شده وجود ندارد.",
			"clearFilters": "پاک کردن فیلترها",
			"showing": "نمایش {{from}} تا {{to}} از {{total}} پیام",
			"previousPage": "صفحه قبلی",
			"nextPage": "صفحه بعدی",
			"loadError": "بارگذاری پیام‌های تماس امکان‌پذیر نیست."
		},
		"requestDetails": {
			"title": "جزئیات درخواست پیش‌فاکتور",
			"customerInformation": "اطلاعات مشتری",
			"productInformation": "اطلاعات محصول",
			"technicalRequirements": "نیازمندی‌های فنی",
			"attachments": "فایل‌های پیوست",
			"statusHistory": "تاریخچه تغییر وضعیت",
			"referenceCode": "کد مرجع درخواست",
			"firstName": "نام",
			"lastName": "نام خانوادگی",
			"email": "آدرس ایمیل",
			"phone": "شماره تماس",
			"companyName": "نام شرکت",
			"country": "کشور",
			"jobTitle": "سمت شغلی",
			"product": "محصول",
			"category": "دسته‌بندی",
			"quantity": "تعداد",
			"requestType": "نوع درخواست",
			"locale": "زبان ثبت درخواست",
			"submittedAt": "تاریخ ثبت",
			"updatedAt": "آخرین به‌روزرسانی",
			"noValue": "ثبت نشده",
			"noAttachments": "فایلی پیوست نشده است.",
			"download": "دریافت فایل PDF",
			"downloading": "در حال دریافت...",
			"fromStatus": "وضعیت قبلی",
			"toStatus": "وضعیت جدید",
			"changedBy": "تغییردهنده",
			"changeSource": "منبع تغییر",
			"changeDate": "تاریخ تغییر",
			"system": "سیستم",
			"admin": "مدیر",
			"notFound": "درخواست پیش‌فاکتور موردنظر پیدا نشد.",
			"loadError": "دریافت جزئیات درخواست با مشکل مواجه شد.",
			"downloadError": "دریافت فایل پیوست با مشکل مواجه شد."
		},
		"status": {
			"NEW": "جدید",
			"UNDER_REVIEW": "در حال بررسی",
			"QUOTED": "پیش‌فاکتور صادر شده",
			"CLOSED": "بسته شده",
			"RECEIVED": "دریافت‌شده",
			"REPLIED": "پاسخ داده‌شده"
		},
		"requestTypes": {
			"QUOTATION": "درخواست پیش‌فاکتور",
			"TECHNICAL_CONSULTATION": "مشاوره فنی",
			"PRODUCT_AVAILABILITY": "بررسی موجودی محصول",
			"OTHER": "سایر درخواست‌ها"
		},
		"actions": {
			"viewDetails": "مشاهده جزئیات",
			"updateStatus": "تغییر وضعیت",
			"confirmUpdate": "تأیید تغییر",
			"statusUpdated": "وضعیت درخواست با موفقیت تغییر کرد.",
			"invalidTransition": "تغییر وضعیت انتخاب‌شده مجاز نیست.",
			"statusConflict": "وضعیت این درخواست هم‌زمان توسط عملیات دیگری تغییر کرده است. صفحه را تازه‌سازی و دوباره تلاش کنید.",
			"updateError": "تغییر وضعیت درخواست با مشکل مواجه شد."
		},
		"errors": {
			"unauthorized": "نشست شما منقضی شده است. لطفاً دوباره وارد شوید.",
			"forbidden": "شما مجوز دسترسی به این بخش را ندارید.",
			"notFound": "اطلاعات موردنظر پیدا نشد.",
			"rateLimited": "تعداد درخواست‌ها بیش از حد مجاز است. لطفاً کمی بعد دوباره تلاش کنید.",
			"generic": "خطای غیرمنتظره‌ای رخ داده است. لطفاً دوباره تلاش کنید."
		},
		"contactInquiryDetails": {
			"title": "جزئیات پیام تماس",
			"notFound": "پیام تماس موردنظر پیدا نشد.",
			"loadError": "دریافت جزئیات پیام با مشکل مواجه شد.",
			"trackingCode": "کد رهگیری",
			"senderInformation": "اطلاعات فرستنده",
			"fullName": "نام و نام خانوادگی",
			"email": "ایمیل",
			"companyName": "نام شرکت",
			"locale": "زبان پیام",
			"messageInformation": "اطلاعات پیام",
			"subject": "موضوع",
			"messageContent": "متن پیام",
			"statusHistory": "تاریخچه تغییر وضعیت",
			"noValue": "ثبت نشده",
			"historyActors": {
				"SYSTEM": "سیستم",
				"ADMIN_EMAIL_LINK": "لینک مدیریتی ایمیل",
				"ADMIN_DASHBOARD": "پنل مدیریت"
			},
			"submittedAt": "تاریخ دریافت",
			"updatedAt": "آخرین به‌روزرسانی"
		}
	},
	language: {
		"label": "تغییر زبان",
		"english": "English",
		"persian": "فارسی",
		"switchToEnglish": "تغییر زبان به انگلیسی",
		"switchToPersian": "تغییر زبان به فارسی"
	},
	navigation: {
		"primary": "منوی اصلی",
		"about": "درباره ما",
		"services": "خدمات",
		"industries": "صنایع",
		"products": "محصولات",
		"projects": "پروژه‌ها",
		"contact": "تماس با ما",
		"requestQuote": "درخواست استعلام",
		"openMenu": "باز کردن منوی اصلی",
		"closeMenu": "بستن منوی اصلی"
	},
	servicesList: {
		"equipmentSupply": "تأمین تجهیزات صنعتی",
		"instrumentation": "ابزار دقیق و کنترل",
		"engineering": "راهکارهای مهندسی",
		"procurement": "خدمات تأمین و تدارکات",
		"projectSupport": "پشتیبانی پروژه‌های صنعتی"
	},
	footer: {
		"description": "تأمین تجهیزات صنعتی، پشتیبانی مهندسی و راهکارهای تدارکاتی برای صنایع زیرساختی.",
		"quickLinks": "دسترسی سریع",
		"services": "خدمات ما",
		"contact": "اطلاعات تماس",
		"email": "ایمیل",
		"phone": "تلفن",
		"social": "شبکه‌های اجتماعی",
		"demoNotice": "اطلاعات تماس نمایشی برای این پروژه مفهومی است.",
		"copyright": "© {{year}} Arta Engineering. تمامی حقوق محفوظ است."
	},
	placeholder: { "description": "این بخش در حال توسعه است. لطفاً در آینده دوباره مراجعه کنید." },
	notFound: {
		"title": "صفحه موردنظر پیدا نشد",
		"description": "صفحه‌ای که به دنبال آن هستید وجود ندارد.",
		"home": "بازگشت به صفحه اصلی"
	}
};
// src/i18n/config.ts
var LANGUAGE_STORAGE_KEY = "arta-admin-language";
var currentPath = typeof window !== "undefined" ? window.location.pathname : "/";
var routeLocale = currentPath.match(/^\/(fa|en)(?=\/|$)/)?.[1];
var savedLanguage = (currentPath === "/admin" || currentPath.startsWith("/admin/")) && typeof window !== "undefined" ? window.localStorage.getItem(LANGUAGE_STORAGE_KEY) : null;
var initialLanguage = routeLocale === "en" || routeLocale === "fa" ? routeLocale : savedLanguage === "en" || savedLanguage === "fa" ? savedLanguage : "fa";
i18n.on("languageChanged", (language) => {
	if (typeof window !== "undefined" && (window.location.pathname === "/admin" || window.location.pathname.startsWith("/admin/")) && (language === "en" || language === "fa")) window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
});
i18n.use(initReactI18next).init({
	resources: {
		en: { common: common_default$1 },
		fa: { common: common_default }
	},
	lng: initialLanguage,
	fallbackLng: "en",
	supportedLngs: ["en", "fa"],
	defaultNS: "common",
	ns: ["common"],
	interpolation: { escapeValue: false }
});
var config_default = i18n;
// src/root.tsx
var root_exports = /* @__PURE__ */ __exportAll({
	HydrateFallback: () => HydrateFallback,
	Layout: () => Layout,
	default: () => root_default,
	loader: () => loader
});
function loader({ params }) {
	return { locale: params.locale === "en" ? "en" : "fa" };
}
function Layout({ children }) {
	const locale = useRouteLoaderData("root")?.locale ?? "fa";
	return /* @__PURE__ */ jsxs("html", {
		lang: locale,
		dir: locale === "fa" ? "rtl" : "ltr",
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charSet: "UTF-8" }),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1.0"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "icon",
				type: "image/x-icon",
				href: "/favicon.ico"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "icon",
				type: "image/png",
				sizes: "32x32",
				href: "/favicon-32.png"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "apple-touch-icon",
				sizes: "180x180",
				href: "/favicon-180.png"
			}),
			/* @__PURE__ */ jsx(Meta, {}),
			/* @__PURE__ */ jsx(Links, {})
		] }), /* @__PURE__ */ jsxs("body", { children: [
			children,
			/* @__PURE__ */ jsx(ScrollRestoration, {}),
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
}
var HydrateFallback = UNSAFE_withHydrateFallbackProps(function HydrateFallback() {
	return /* @__PURE__ */ jsx("main", {
		className: "flex min-h-screen items-center justify-center bg-brand-off-white",
		children: /* @__PURE__ */ jsx("p", {
			className: "text-brand-graphite",
			children: "در حال بارگذاری Arta Engineering..."
		})
	});
});
var root_default = UNSAFE_withComponentProps(function Root() {
	return /* @__PURE__ */ jsx(Outlet, {});
});
// src/routes/root-redirect.tsx
var root_redirect_exports = /* @__PURE__ */ __exportAll({ default: () => root_redirect_default });
var root_redirect_default = UNSAFE_withComponentProps(function RootRedirect() {
	const navigate = useNavigate();
	useEffect(() => {
		navigate("/fa", { replace: true });
	}, [navigate]);
	return /* @__PURE__ */ jsx("main", {
		lang: "fa",
		dir: "rtl",
		className: "flex min-h-screen items-center justify-center bg-brand-off-white",
		children: /* @__PURE__ */ jsx("p", {
			className: "text-brand-graphite",
			children: "در حال انتقال به نسخه فارسی..."
		})
	});
});
// src/components/layout/LanguageSwitcher.tsx
function LanguageSwitcher() {
	const { locale } = useParams();
	const { pathname, search, hash } = useLocation();
	const currentLocale = locale === "fa" ? "fa" : "en";
	const targetLocale = currentLocale === "fa" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const localePattern = /^\/(fa|en)(?=\/|$)/;
	const targetPath = localePattern.test(pathname) ? pathname.replace(localePattern, `/${targetLocale}`) : `/${targetLocale}`;
	const label = targetLocale === "en" ? t("language.english") : t("language.persian");
	const ariaLabel = targetLocale === "en" ? t("language.switchToEnglish") : t("language.switchToPersian");
	return /* @__PURE__ */ jsx(Link, {
		to: {
			pathname: targetPath,
			search,
			hash
		},
		lang: targetLocale,
		dir: targetLocale === "fa" ? "rtl" : "ltr",
		"aria-label": ariaLabel,
		title: ariaLabel,
		className: "\r\n        inline-flex\r\n        min-h-10\r\n        items-center\r\n        justify-center\r\n        rounded-lg\r\n        border\r\n        border-brand-light-gray\r\n        px-4\r\n        py-2\r\n        text-sm\r\n        font-semibold\r\n        text-brand-navy\r\n        transition-colors\r\n        hover:border-brand-copper\r\n        hover:text-brand-copper\r\n        focus-visible:outline-2\r\n        focus-visible:outline-offset-2\r\n        focus-visible:outline-brand-copper\r\n      ",
		children: label
	});
}
// src/components/layout/navigation.ts
var mainNavigation = [
	{
		path: "about",
		labelKey: "navigation.about"
	},
	{
		path: "services",
		labelKey: "navigation.services"
	},
	{
		path: "industries",
		labelKey: "navigation.industries"
	},
	{
		path: "products",
		labelKey: "navigation.products"
	},
	{
		path: "projects",
		labelKey: "navigation.projects"
	},
	{
		path: "contact",
		labelKey: "navigation.contact"
	}
];
// src/components/layout/Header.tsx
function Header() {
	const { locale } = useParams();
	const { pathname } = useLocation();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);
	const isHeaderCompact = isScrolled && !isMobileMenuOpen;
	useEffect(() => {
		setIsMobileMenuOpen(false);
	}, [pathname]);
	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 32);
		};
		handleScroll();
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);
	const navigationLinks = (isMobile = false) => mainNavigation.map((item) => /* @__PURE__ */ jsx(NavLink, {
		to: `/${currentLocale}/${item.path}`,
		onClick: () => setIsMobileMenuOpen(false),
		className: ({ isActive }) => [
			"block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors",
			isActive ? "text-brand-copper" : "text-brand-graphite hover:text-brand-copper",
			isMobile ? "w-full" : ""
		].join(" "),
		children: t(item.labelKey)
	}, item.path));
	return /* @__PURE__ */ jsx("header", {
		className: `
    fixed inset-x-0 top-0 z-50
    flex justify-center
    transition-[padding] duration-400 ease-in-out
   ${isHeaderCompact ? "px-3 pt-3 sm:px-6 sm:pt-4" : "px-0 pt-0"}
  `,
		children: /* @__PURE__ */ jsxs("div", {
			className: `
    w-full
   transition-[max-width,border-radius,box-shadow,background-color]
duration-400 ease-in-out
    ${isHeaderCompact ? `
  max-w-6xl
  overflow-hidden
  rounded-2xl
  border border-brand-light-gray
  bg-brand-off-white/95
  shadow-xl
  backdrop-blur-xl
` : `
  max-w-full
  rounded-none
  border-b border-brand-light-gray
  bg-brand-off-white/95
  backdrop-blur
`}
  `,
			children: [/* @__PURE__ */ jsxs("div", {
				className: `
    mx-auto flex w-full max-w-7xl
    items-center justify-between gap-4
    px-4 sm:px-6 lg:px-8
    transition-all duration-400 ease-in-out
    ${isHeaderCompact ? "py-3 sm:px-5 lg:px-6" : "py-4"}
  `,
				children: [
					/* @__PURE__ */ jsxs(Link, {
						to: `/${currentLocale}`,
						"aria-label": t("brand.name"),
						className: "inline-flex shrink-0 items-center gap-3",
						children: [/* @__PURE__ */ jsx("img", {
							src: "/images/brand/arta-symbol-light.svg",
							alt: "",
							"aria-hidden": "true",
							className: "size-10 shrink-0 object-contain"
						}), /* @__PURE__ */ jsxs("span", {
							className: "flex flex-col",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-sm font-bold tracking-wider text-brand-navy",
								children: t("brand.name")
							}), /* @__PURE__ */ jsx("span", {
								className: "mt-1 hidden text-xs text-brand-graphite sm:block",
								children: t("brand.tagline")
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "hidden items-center gap-3 xl:flex",
						children: [
							/* @__PURE__ */ jsx("nav", {
								"aria-label": t("navigation.primary"),
								className: "flex items-center gap-1",
								children: navigationLinks()
							}),
							/* @__PURE__ */ jsx(LanguageSwitcher, {}),
							/* @__PURE__ */ jsx(Link, {
								to: `/${currentLocale}/request-quote`,
								className: "inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-lg bg-brand-copper px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-copper",
								children: t("navigation.requestQuote")
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2 xl:hidden",
						children: [/* @__PURE__ */ jsx(LanguageSwitcher, {}), /* @__PURE__ */ jsx("button", {
							type: "button",
							"aria-label": isMobileMenuOpen ? t("navigation.closeMenu") : t("navigation.openMenu"),
							"aria-expanded": isMobileMenuOpen,
							"aria-controls": "mobile-navigation",
							onClick: () => setIsMobileMenuOpen((previous) => !previous),
							className: "inline-flex size-10 items-center justify-center rounded-lg border border-brand-light-gray text-brand-navy transition-colors hover:border-brand-copper hover:text-brand-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-copper",
							children: isMobileMenuOpen ? /* @__PURE__ */ jsx(X, {
								size: 22,
								"aria-hidden": "true"
							}) : /* @__PURE__ */ jsx(Menu, {
								size: 22,
								"aria-hidden": "true"
							})
						})]
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				id: "mobile-navigation",
				"aria-hidden": !isMobileMenuOpen,
				inert: !isMobileMenuOpen,
				className: `
    grid overflow-hidden
    bg-brand-off-white
    transition-[grid-template-rows,opacity]
    duration-500
    ease-[cubic-bezier(0.22,1,0.36,1)]
    motion-reduce:transition-none
    xl:hidden
    ${isMobileMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"}
  `,
				children: /* @__PURE__ */ jsx("div", {
					className: "min-h-0 overflow-hidden border-t border-brand-light-gray",
					children: /* @__PURE__ */ jsxs("nav", {
						"aria-label": t("navigation.primary"),
						className: "\r\n        mx-auto flex max-w-7xl\r\n        flex-col gap-1\r\n        px-4 py-4 sm:px-6\r\n      ",
						children: [navigationLinks(true), /* @__PURE__ */ jsx(Link, {
							to: `/${currentLocale}/request-quote`,
							onClick: () => setIsMobileMenuOpen(false),
							className: "\r\n          mt-3 inline-flex min-h-11\r\n          items-center justify-center\r\n          rounded-lg bg-brand-copper\r\n          px-4 py-3\r\n          text-sm font-semibold\r\n          text-white\r\n          transition-colors\r\n          hover:bg-brand-navy\r\n        ",
							children: t("navigation.requestQuote")
						})]
					})
				})
			})]
		})
	});
}
// src/components/layout/Footer.tsx
var serviceKeys = [
	"equipmentSupply",
	"instrumentation",
	"engineering",
	"procurement",
	"projectSupport"
];
function Footer() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
	return /* @__PURE__ */ jsxs("footer", {
		className: "border-t border-white/10\r\n  bg-[#0B1D2E] text-brand-off-white",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx(Link, {
						to: `/${currentLocale}`,
						className: "inline-block text-xl font-bold tracking-wider text-white",
						children: t("brand.name")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-5 text-sm leading-7 text-slate-300",
						children: t("footer.description")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 text-sm font-medium text-brand-copper",
						children: t("brand.tagline")
					})
				] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-5 text-base font-semibold text-white",
					children: t("footer.quickLinks")
				}), /* @__PURE__ */ jsx("ul", {
					className: "space-y-3",
					children: mainNavigation.map((item) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
						to: `/${currentLocale}/${item.path}`,
						className: "\r\n  rounded-sm\r\n  text-sm text-slate-300\r\n  transition-colors\r\n  hover:text-brand-copper\r\n  focus-visible:outline-2\r\n  focus-visible:outline-offset-4\r\n  focus-visible:outline-brand-copper\r\n",
						children: t(item.labelKey)
					}) }, item.path))
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-5 text-base font-semibold text-white",
					children: t("footer.services")
				}), /* @__PURE__ */ jsx("ul", {
					className: "space-y-3",
					children: serviceKeys.map((key) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
						to: `/${currentLocale}/services`,
						className: "\r\n  rounded-sm\r\n  text-sm text-slate-300\r\n  transition-colors\r\n  hover:text-brand-copper\r\n  focus-visible:outline-2\r\n  focus-visible:outline-offset-4\r\n  focus-visible:outline-brand-copper\r\n",
						children: t(`servicesList.${key}`)
					}) }, key))
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "mb-5 text-base font-semibold text-white",
					children: t("footer.contact")
				}), /* @__PURE__ */ jsxs("div", {
					className: "space-y-4 text-sm",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
							className: "mb-1 font-medium text-brand-copper",
							children: t("footer.email")
						}), /* @__PURE__ */ jsx("a", {
							href: "mailto:info@arta-engineering.example",
							dir: "ltr",
							className: "\r\n  rounded-sm\r\n  text-slate-300\r\n  transition-colors\r\n  hover:text-white\r\n  focus-visible:outline-2\r\n  focus-visible:outline-offset-4\r\n  focus-visible:outline-brand-copper\r\n",
							children: "info@arta-engineering.example"
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
							className: "mb-1 font-medium text-brand-copper",
							children: t("footer.phone")
						}), /* @__PURE__ */ jsx("a", {
							href: "tel:+982100000000",
							dir: "ltr",
							className: "\r\n  rounded-sm\r\n  text-slate-300\r\n  transition-colors\r\n  hover:text-white\r\n  focus-visible:outline-2\r\n  focus-visible:outline-offset-4\r\n  focus-visible:outline-brand-copper\r\n",
							children: "+98 21 0000 0000"
						})] }),
						/* @__PURE__ */ jsx("p", {
							className: "text-xs leading-6 text-slate-400",
							children: t("footer.demoNotice")
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-3 border-t border-slate-600 pt-4",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-xs text-slate-400",
								children: "LinkedIn"
							}), /* @__PURE__ */ jsx("span", {
								className: "text-xs text-slate-400",
								children: "Instagram"
							})]
						})
					]
				})] })
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "border-t border-slate-600",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-7xl px-6 py-5",
				children: /* @__PURE__ */ jsx("p", {
					dir: "auto",
					className: "text-center text-xs text-slate-400",
					children: t("footer.copyright", { year: currentYear })
				})
			})
		})]
	});
}
// src/routes/locale-layout.tsx
var locale_layout_exports = /* @__PURE__ */ __exportAll({ default: () => locale_layout_default });
var locale_layout_default = UNSAFE_withComponentProps(function LocaleLayout() {
	const { locale } = useParams();
	useEffect(() => {
		if (locale !== "fa" && locale !== "en") return;
		document.documentElement.lang = locale;
		document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
		if (config_default.resolvedLanguage !== locale) config_default.changeLanguage(locale);
	}, [locale]);
	if (locale !== "fa" && locale !== "en") return /* @__PURE__ */ jsx(Navigate, {
		to: "/fa",
		replace: true
	});
	return /* @__PURE__ */ jsxs("div", {
		lang: locale,
		dir: locale === "fa" ? "rtl" : "ltr",
		className: "flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ jsx(Header, {}),
			/* @__PURE__ */ jsx("div", {
				className: "flex-1",
				children: /* @__PURE__ */ jsx(Outlet, {})
			}),
			/* @__PURE__ */ jsx(Footer, {})
		]
	});
});
// src/components/home/HeroSection.tsx
var capabilityItems = [
	{
		key: "home.highlights.engineeringSupport",
		Icon: Settings2
	},
	{
		key: "home.highlights.technicalEvaluation",
		Icon: ClipboardCheck
	},
	{
		key: "home.highlights.equipmentSourcing",
		Icon: PackageSearch
	}
];
function HeroSection() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsxs("section", {
		"aria-labelledby": "home-hero-title",
		className: "\r\n        relative isolate flex\r\n        min-h-[560px] items-center\r\n        overflow-hidden\r\n        bg-brand-navy text-white\r\n        sm:min-h-[640px]\r\n        lg:min-h-[680px]\r\n      ",
		children: [
			/* @__PURE__ */ jsx("img", {
				src: "/images/hero-industrial.png",
				alt: "",
				"aria-hidden": "true",
				fetchPriority: "high",
				decoding: "async",
				className: "\r\n          absolute inset-0 z-0\r\n          h-full w-full\r\n          object-cover object-center\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute inset-0 z-10\r\n          bg-brand-navy/60\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				className: "\r\n          relative z-20\r\n          mx-auto w-full max-w-7xl\r\n         px-6 pt-28 pb-16\r\nsm:px-8 sm:py-20\r\nlg:py-28\r\n        ",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-4xl text-start",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "h-px w-10 shrink-0 bg-brand-copper"
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
								children: t("home.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h1", {
							id: "home-hero-title",
							className: `
             mt-5 max-w-4xl
text-4xl font-bold leading-[1.4]
sm:mt-7
              text-white
              sm:text-5xl sm:leading-[1.35]
              lg:text-6xl lg:leading-[1.25]
              ${currentLocale === "en" ? "tracking-tight" : "tracking-normal"}
            `,
							children: t("home.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n             mt-5 max-w-2xl\r\ntext-base leading-8\r\nsm:mt-7\r\n              text-slate-200\r\n              sm:text-lg sm:leading-9\r\n            ",
							children: t("home.description")
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "\r\n              mt-8 flex flex-col\r\nsm:mt-10\r\n              items-stretch gap-4\r\n              sm:flex-row sm:items-center\r\n            ",
							children: [/* @__PURE__ */ jsxs(Link, {
								to: `/${currentLocale}/services`,
								className: "\r\n                group inline-flex min-h-12\r\n                w-full sm:w-auto\r\n                items-center justify-center gap-3\r\n                rounded-lg\r\n                bg-brand-copper\r\n                px-7 py-3\r\n                text-sm font-semibold text-white\r\n                transition-colors duration-300\r\n                hover:bg-white hover:text-brand-navy\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
								children: [/* @__PURE__ */ jsx("span", { children: t("home.exploreCapabilities") }), /* @__PURE__ */ jsx(DirectionArrow, {
									size: 17,
									"aria-hidden": "true",
									className: "transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
								})]
							}), /* @__PURE__ */ jsxs(Link, {
								to: `/${currentLocale}/request-quote`,
								className: "\r\n                group inline-flex min-h-12\r\n                w-full sm:w-auto\r\n                items-center justify-center gap-3\r\n                rounded-lg\r\n                border border-white/50\r\n                px-7 py-3\r\n                text-sm font-semibold text-white\r\n                transition-colors duration-300\r\n                hover:border-brand-copper\r\n                hover:bg-brand-copper\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
								children: [/* @__PURE__ */ jsx("span", { children: t("navigation.requestQuote") }), /* @__PURE__ */ jsx(DirectionArrow, {
									size: 17,
									"aria-hidden": "true",
									className: "transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
								})]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-10 border-t border-white/20 pt-6",
							children: [/* @__PURE__ */ jsx("p", {
								className: "\r\n                mb-5 text-xs font-semibold\r\n                tracking-wider text-slate-300\r\n              ",
								children: t("home.capabilitiesLabel")
							}), /* @__PURE__ */ jsx("ul", {
								className: "\r\n  grid grid-cols-2 items-center\r\n  justify-items-center\r\n  gap-x-4 gap-y-4\r\n  sm:flex sm:flex-wrap\r\n  sm:gap-x-8 sm:gap-y-5\r\n",
								children: capabilityItems.map(({ key, Icon }) => /* @__PURE__ */ jsxs("li", {
									className: "\r\n  flex w-full min-w-0\r\n  items-center justify-center gap-2\r\n  last:col-span-2\r\n  last:w-auto\r\n  last:justify-self-center\r\n  sm:w-auto sm:gap-3\r\n",
									children: [/* @__PURE__ */ jsx(Icon, {
										size: 19,
										strokeWidth: 1.7,
										"aria-hidden": "true",
										className: "shrink-0 text-brand-copper"
									}), /* @__PURE__ */ jsx("span", {
										className: "\r\n          min-w-0 text-sm font-medium\r\n          text-slate-200\r\n        ",
										children: t(key)
									})]
								}, key))
							})]
						})
					]
				})
			})
		]
	});
}
// src/components/home/CompanyIntroduction.tsx
function CompanyIntroduction() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "company-introduction-title",
		className: "\r\n        bg-brand-off-white\r\n       pt-20 pb-14\r\nsm:py-20\r\nlg:py-28\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "\r\n          mx-auto grid\r\n          max-w-7xl grid-cols-1\r\n          items-center gap-8\r\n          px-6 sm:px-8\r\n          sm:gap-12\r\n          lg:grid-cols-2 lg:gap-16\r\n        ",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							className: "h-px w-10 shrink-0 bg-brand-copper"
						}), /* @__PURE__ */ jsx("p", {
							className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
							children: t("companyIntroduction.eyebrow")
						})]
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "company-introduction-title",
						className: "\r\n             mt-5 sm:mt-6\r\n              text-3xl font-bold leading-[1.5]\r\n              text-brand-navy\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
						children: t("companyIntroduction.title")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n             mt-5\r\ntext-base leading-7\r\nsm:mt-7 sm:leading-9\r\n              text-brand-graphite\r\n              sm:text-lg sm:leading-9\r\n            ",
						children: t("companyIntroduction.description")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n             mt-4\r\ntext-sm leading-7\r\ntext-brand-graphite/80\r\nsm:mt-5 sm:text-base sm:leading-8\r\n            ",
						children: t("companyIntroduction.supportingText")
					}),
					/* @__PURE__ */ jsxs(Link, {
						to: `/${currentLocale}/about`,
						className: "\r\n              group mt-6 sm:mt-8\r\n              inline-flex items-center gap-3\r\n              text-sm font-semibold\r\n              text-brand-navy\r\n              transition-colors duration-300\r\n              hover:text-brand-copper\r\n              focus-visible:outline-2\r\n              focus-visible:outline-offset-4\r\n              focus-visible:outline-brand-copper\r\n            ",
						children: [/* @__PURE__ */ jsx("span", { children: t("companyIntroduction.cta") }), /* @__PURE__ */ jsx(DirectionArrow, {
							size: 18,
							"aria-hidden": "true",
							className: "\r\n                transition-transform duration-300\r\n                group-hover:translate-x-1\r\n                motion-reduce:transition-none\r\n              "
						})]
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "relative",
				children: [/* @__PURE__ */ jsx("div", {
					"aria-hidden": "true",
					className: "\r\n              absolute -bottom-3 -end-3\r\n              h-full w-full\r\n              rounded-2xl\r\n              border border-brand-copper/40\r\n            "
				}), /* @__PURE__ */ jsx("img", {
					src: "/images/company-introduction.webp",
					alt: t("companyIntroduction.imageAlt"),
					loading: "lazy",
					decoding: "async",
					className: "\r\n              relative z-10\r\n              aspect-[4/3]\r\n              w-full\r\n              rounded-2xl\r\n              object-cover\r\n              shadow-xl\r\n            "
				})]
			})]
		})
	});
}
// src/features/services/data/services.ts
var services = [
	{
		id: "equipment-supply",
		titleKey: "servicesList.equipmentSupply",
		descriptionKey: "coreServices.items.equipmentSupply.description",
		image: "/images/services/industrial-equipment-supply.jpeg",
		Icon: Settings2,
		gridClass: "lg:col-span-2"
	},
	{
		id: "instrumentation",
		titleKey: "servicesList.instrumentation",
		descriptionKey: "coreServices.items.instrumentation.description",
		image: "/images/services/instrumentation-control.jpg",
		Icon: Gauge,
		gridClass: "lg:col-span-2"
	},
	{
		id: "engineering",
		titleKey: "servicesList.engineering",
		descriptionKey: "coreServices.items.engineering.description",
		image: "/images/services/engineering-solutions.jpg",
		Icon: DraftingCompass,
		gridClass: "lg:col-span-2"
	},
	{
		id: "procurement",
		titleKey: "servicesList.procurement",
		descriptionKey: "coreServices.items.procurement.description",
		image: "/images/services/procurement-services.jpg",
		Icon: PackageSearch,
		gridClass: "lg:col-span-3"
	},
	{
		id: "project-support",
		titleKey: "servicesList.projectSupport",
		descriptionKey: "coreServices.items.projectSupport.description",
		image: "/images/services/industrial-project-support.jpg",
		Icon: Factory,
		gridClass: "lg:col-span-3"
	}
];
// src/components/home/CoreServices.tsx
function CoreServices() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "core-services-title",
		className: "\r\n        bg-white\r\n        py-20\r\n        sm:py-24\r\n        lg:py-28\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 sm:px-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-12 max-w-3xl sm:mb-14",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							className: "h-px w-10 shrink-0 bg-brand-copper"
						}), /* @__PURE__ */ jsx("p", {
							className: "\r\n              text-xs font-semibold\r\n              tracking-widest\r\n              text-brand-copper\r\n              sm:text-sm\r\n            ",
							children: t("coreServices.eyebrow")
						})]
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "core-services-title",
						className: "\r\n              mt-6\r\n              text-3xl font-bold leading-[1.5]\r\n              text-brand-navy\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
						children: t("coreServices.title")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n            mt-5 max-w-2xl\r\n            text-base leading-8\r\n            text-brand-graphite\r\n            sm:text-lg sm:leading-9\r\n          ",
						children: t("coreServices.description")
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "\r\n          grid grid-cols-1 gap-6\r\n          sm:grid-cols-2\r\n          lg:grid-cols-6\r\n        ",
				children: services.map((item) => {
					const Icon = item.Icon;
					const imagePath = item.image;
					return /* @__PURE__ */ jsxs("article", {
						className: `
                  group flex h-full flex-col
                  overflow-hidden
                  rounded-2xl
                  border border-brand-light-gray
                  bg-brand-off-white
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                  motion-reduce:transform-none
                  ${item.gridClass}
                `,
						children: [/* @__PURE__ */ jsxs("div", {
							className: "\r\n                  relative aspect-[16/10]\r\n                  overflow-hidden\r\n                  bg-brand-light-gray\r\n                ",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "\r\n                    absolute inset-0\r\n                    grid place-items-center\r\n                    text-brand-navy/20\r\n                  ",
									children: /* @__PURE__ */ jsx(Icon, {
										size: 56,
										strokeWidth: 1.2
									})
								}),
								/* @__PURE__ */ jsx("img", {
									src: imagePath,
									alt: "",
									"aria-hidden": "true",
									loading: "lazy",
									decoding: "async",
									onError: (event) => {
										event.currentTarget.style.display = "none";
									},
									className: "\r\n                      absolute inset-0\r\n                      h-full w-full\r\n                      object-cover\r\n                      transition-transform duration-700\r\n                      group-hover:scale-105\r\n                      motion-reduce:transition-none\r\n                    "
								}),
								/* @__PURE__ */ jsx("div", {
									"aria-hidden": "true",
									className: "\r\n                      pointer-events-none\r\n                      absolute inset-0\r\n                      bg-gradient-to-t\r\n                      from-brand-navy/40\r\n                      via-transparent\r\n                      to-transparent\r\n                    "
								}),
								/* @__PURE__ */ jsx("div", {
									className: "\r\n                    absolute top-4 start-4\r\n                    grid size-11 place-items-center\r\n                    rounded-lg\r\n                    bg-brand-navy/90\r\n                    text-brand-copper\r\n                    backdrop-blur-sm\r\n                  ",
									children: /* @__PURE__ */ jsx(Icon, {
										size: 21,
										strokeWidth: 1.7
									})
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "\r\n                  flex flex-1 flex-col\r\n                  p-5 sm:p-6\r\n                ",
							children: [
								/* @__PURE__ */ jsx("h3", {
									className: "\r\n                    text-xl font-bold\r\n                    leading-8\r\n                    text-brand-navy\r\n                  ",
									children: t(item.titleKey)
								}),
								/* @__PURE__ */ jsx("p", {
									className: "\r\n                    mt-4\r\n                    text-sm leading-7\r\n                    text-brand-graphite\r\n                  ",
									children: t(item.descriptionKey)
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-auto pt-7",
									children: /* @__PURE__ */ jsxs(Link, {
										to: `/${currentLocale}/services`,
										"aria-label": `${t("coreServices.learnMore")}: ${t(item.titleKey)}`,
										className: `
                        group/link
                        inline-flex items-center gap-2
                        text-sm font-semibold
                        text-brand-blue
                        transition-colors
                        hover:text-brand-copper
                        focus-visible:outline-2
                        focus-visible:outline-offset-4
                        focus-visible:outline-brand-copper
                      `,
										children: [/* @__PURE__ */ jsx("span", { children: t("coreServices.learnMore") }), /* @__PURE__ */ jsx(DirectionArrow, {
											size: 17,
											"aria-hidden": "true",
											className: `
                          transition-transform duration-300
                          ${currentLocale === "fa" ? "group-hover/link:-translate-x-1" : "group-hover/link:translate-x-1"}
                        `
										})]
									})
								})
							]
						})]
					}, item.id);
				})
			})]
		})
	});
}
// src/components/home/IndustriesWeServe.tsx
var industryItems = [
	{
		number: "01",
		titleKey: "industries.items.oilGas.title",
		descriptionKey: "industries.items.oilGas.description",
		imageAltKey: "industries.items.oilGas.imageAlt",
		image: "/images/industries/oil-gas.jpeg",
		Icon: Flame,
		gridClass: "lg:col-span-2"
	},
	{
		number: "02",
		titleKey: "industries.items.petrochemical.title",
		descriptionKey: "industries.items.petrochemical.description",
		imageAltKey: "industries.items.petrochemical.imageAlt",
		image: "/images/industries/petrochemical.jpg",
		Icon: FlaskConical,
		gridClass: "lg:col-span-2"
	},
	{
		number: "03",
		titleKey: "industries.items.powerGeneration.title",
		descriptionKey: "industries.items.powerGeneration.description",
		imageAltKey: "industries.items.powerGeneration.imageAlt",
		image: "/images/industries/power-generation.jpg",
		Icon: Zap,
		gridClass: "lg:col-span-2"
	},
	{
		number: "04",
		titleKey: "industries.items.waterWastewater.title",
		descriptionKey: "industries.items.waterWastewater.description",
		imageAltKey: "industries.items.waterWastewater.imageAlt",
		image: "/images/industries/water-wastewater.jpeg",
		Icon: Droplets,
		gridClass: "lg:col-span-3"
	},
	{
		number: "05",
		titleKey: "industries.items.manufacturing.title",
		descriptionKey: "industries.items.manufacturing.description",
		imageAltKey: "industries.items.manufacturing.imageAlt",
		image: "/images/industries/industrial-manufacturing.webp",
		Icon: Factory,
		gridClass: "lg:col-span-3"
	}
];
function IndustriesWeServe({ showExploreLinks = true }) {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "industries-title",
		className: "\r\n        bg-brand-off-white\r\npt-24 pb-16\r\nsm:py-20\r\nlg:py-24\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 sm:px-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-12 max-w-3xl sm:mb-14",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							className: "h-px w-10 shrink-0 bg-brand-copper"
						}), /* @__PURE__ */ jsx("p", {
							className: "\r\n              text-xs font-semibold\r\n              tracking-widest\r\n              text-brand-copper\r\n              sm:text-sm\r\n            ",
							children: t("industries.eyebrow")
						})]
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "industries-title",
						className: "\r\n              mt-6\r\n              text-3xl font-bold leading-[1.5]\r\n              text-brand-navy\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
						children: t("industries.title")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n            mt-5 max-w-2xl\r\n            text-base leading-8\r\n            text-brand-graphite\r\n            sm:text-lg sm:leading-9\r\n          ",
						children: t("industries.description")
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "\r\n          grid grid-cols-1 gap-6\r\n          sm:grid-cols-2\r\n          lg:grid-cols-6\r\n        ",
				children: industryItems.map((item) => {
					const Icon = item.Icon;
					return /* @__PURE__ */ jsxs("article", {
						className: `
                  group flex h-full flex-col
                  overflow-hidden
                  rounded-2xl
                  border border-brand-light-gray
                  bg-white
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                  motion-reduce:transform-none
                  ${item.gridClass}
                `,
						children: [/* @__PURE__ */ jsxs("div", {
							className: "\r\n                  relative aspect-[16/10]\r\n                  overflow-hidden\r\n                  bg-brand-navy\r\n                ",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "\r\n                    absolute inset-0\r\n                    grid place-items-center\r\n                    text-brand-copper/70\r\n                  ",
									children: /* @__PURE__ */ jsx(Icon, {
										size: 64,
										strokeWidth: 1.2
									})
								}),
								/* @__PURE__ */ jsx("img", {
									src: item.image,
									alt: t(item.imageAltKey),
									loading: "lazy",
									decoding: "async",
									onError: (event) => {
										event.currentTarget.style.display = "none";
									},
									className: "\r\n                      absolute inset-0\r\n                      h-full w-full\r\n                      object-cover\r\n                      transition-transform duration-700\r\n                      group-hover:scale-105\r\n                      motion-reduce:transition-none\r\n                    "
								}),
								/* @__PURE__ */ jsx("div", {
									"aria-hidden": "true",
									className: "\r\n                      pointer-events-none\r\n                      absolute inset-0\r\n                      bg-gradient-to-t\r\n                      from-brand-navy/90\r\n                      via-brand-navy/20\r\n                      to-transparent\r\n                    "
								}),
								/* @__PURE__ */ jsx("div", {
									className: "\r\n                    absolute top-4 start-4\r\n                    grid size-11 place-items-center\r\n                    rounded-lg\r\n                    bg-brand-navy/90\r\n                    text-brand-copper\r\n                    backdrop-blur-sm\r\n                  ",
									children: /* @__PURE__ */ jsx(Icon, {
										size: 21,
										strokeWidth: 1.7
									})
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "\r\n                    absolute bottom-5 start-5 end-5\r\n                    text-xl font-bold\r\n                    leading-8\r\n                    text-white\r\n                    sm:text-2xl\r\n                  ",
									children: t(item.titleKey)
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "\r\n                  flex flex-1 flex-col\r\n                  p-5 sm:p-6\r\n                ",
							children: [/* @__PURE__ */ jsx("p", {
								className: "\r\n                    text-sm leading-7\r\n                    text-brand-graphite\r\n                  ",
								children: t(item.descriptionKey)
							}), showExploreLinks && /* @__PURE__ */ jsx("div", {
								className: "mt-auto pt-7",
								children: /* @__PURE__ */ jsxs(Link, {
									to: `/${currentLocale}/industries`,
									"aria-label": `${t("industries.explore")}: ${t(item.titleKey)}`,
									className: "\r\n        group/link\r\n        inline-flex items-center gap-2\r\n        text-sm font-semibold\r\n        text-brand-blue\r\n        transition-colors\r\n        hover:text-brand-copper\r\n        focus-visible:outline-2\r\n        focus-visible:outline-offset-4\r\n        focus-visible:outline-brand-copper\r\n      ",
									children: [/* @__PURE__ */ jsx("span", { children: t("industries.explore") }), /* @__PURE__ */ jsx(DirectionArrow, {
										size: 17,
										"aria-hidden": "true",
										className: `
          transition-transform duration-300
          ${currentLocale === "fa" ? "group-hover/link:-translate-x-1" : "group-hover/link:translate-x-1"}
        `
									})]
								})
							})]
						})]
					}, item.number);
				})
			})]
		})
	});
}
// src/features/products/data/featured-products.ts
var featuredProducts = [
	{
		slug: "industrial-centrifugal-pump",
		category: "pumps",
		image: "/images/products/industrial-centrifugal-pump.jpg",
		titleKey: "featuredProducts.items.centrifugalPump.title",
		descriptionKey: "featuredProducts.items.centrifugalPump.description",
		technicalDescriptionKey: "productDetail.items.centrifugalPump.technicalDescription",
		featureKeys: [
			"productDetail.items.centrifugalPump.features.fluidTransfer",
			"productDetail.items.centrifugalPump.features.operatingPrinciple",
			"productDetail.items.centrifugalPump.features.selectionFactors"
		],
		specifications: [
			{
				labelKey: "productDetail.items.centrifugalPump.specifications.flowRate",
				value: "10–250 m³/h"
			},
			{
				labelKey: "productDetail.items.centrifugalPump.specifications.head",
				value: "10–100 m"
			},
			{
				labelKey: "productDetail.items.centrifugalPump.specifications.operatingTemperature",
				value: "−10 to 120 °C"
			},
			{
				labelKey: "productDetail.items.centrifugalPump.specifications.pressure",
				value: "Up to 16 bar"
			},
			{
				labelKey: "productDetail.items.centrifugalPump.specifications.connection",
				value: "DN 25–200"
			},
			{
				labelKey: "productDetail.items.centrifugalPump.specifications.material",
				value: "Cast iron / Stainless steel"
			}
		],
		catalog: {
			fa: {
				href: "/catalogs/centrifugal-pump/catalog-fa.pdf",
				fileName: "catalog-fa.pdf",
				labelKey: "productDetail.catalogFile"
			},
			en: {
				href: "/catalogs/centrifugal-pump/catalog-en.pdf",
				fileName: "catalog-en.pdf",
				labelKey: "productDetail.catalogFile"
			}
		}
	},
	{
		slug: "industrial-gate-valve",
		category: "valves",
		image: "/images/products/industrial-gate-valve.webp",
		titleKey: "featuredProducts.items.gateValve.title",
		descriptionKey: "featuredProducts.items.gateValve.description",
		technicalDescriptionKey: "productDetail.items.gateValve.technicalDescription",
		featureKeys: [
			"productDetail.items.gateValve.features.flowIsolation",
			"productDetail.items.gateValve.features.lowFlowResistance",
			"productDetail.items.gateValve.features.industrialApplications"
		],
		specifications: [
			{
				labelKey: "productDetail.items.gateValve.specifications.sizeRange",
				value: "DN 50–600"
			},
			{
				labelKey: "productDetail.items.gateValve.specifications.pressureClass",
				value: "PN 10–40"
			},
			{
				labelKey: "productDetail.items.gateValve.specifications.operatingTemperature",
				value: "−20 to 250 °C"
			},
			{
				labelKey: "productDetail.items.gateValve.specifications.bodyMaterial",
				value: "Carbon Steel / Stainless Steel"
			},
			{
				labelKey: "productDetail.items.gateValve.specifications.endConnection",
				value: "Flanged"
			},
			{
				labelKey: "productDetail.items.gateValve.specifications.operation",
				value: "Handwheel / Gear Operator"
			}
		],
		catalog: {
			fa: {
				href: "/catalogs/industrial-gate-valve/catalog-fa.pdf",
				fileName: "catalog-fa.pdf",
				labelKey: "productDetail.catalogFile"
			},
			en: {
				href: "/catalogs/industrial-gate-valve/catalog-en.pdf",
				fileName: "catalog-en.pdf",
				labelKey: "productDetail.catalogFile"
			}
		}
	},
	{
		slug: "pressure-transmitter",
		category: "instrumentation",
		image: "/images/products/pressure-transmitter.jpg",
		titleKey: "featuredProducts.items.pressureTransmitter.title",
		descriptionKey: "featuredProducts.items.pressureTransmitter.description",
		technicalDescriptionKey: "productDetail.items.pressureTransmitter.technicalDescription",
		featureKeys: [
			"productDetail.items.pressureTransmitter.features.pressureMeasurement",
			"productDetail.items.pressureTransmitter.features.signalTransmission",
			"productDetail.items.pressureTransmitter.features.processIntegration"
		],
		specifications: [
			{
				labelKey: "productDetail.items.pressureTransmitter.specifications.measurementRange",
				value: "0–10 bar"
			},
			{
				labelKey: "productDetail.items.pressureTransmitter.specifications.outputSignal",
				value: "4–20 mA"
			},
			{
				labelKey: "productDetail.items.pressureTransmitter.specifications.accuracy",
				value: "±0.5% FS"
			},
			{
				labelKey: "productDetail.items.pressureTransmitter.specifications.supplyVoltage",
				value: "12–36 V DC"
			},
			{
				labelKey: "productDetail.items.pressureTransmitter.specifications.processConnection",
				value: "1/2 in NPT"
			},
			{
				labelKey: "productDetail.items.pressureTransmitter.specifications.wettedMaterial",
				value: "Stainless Steel 316L"
			}
		],
		catalog: {
			fa: {
				href: "/catalogs/pressure-transmitter/catalog-fa.pdf",
				fileName: "catalog-fa.pdf",
				labelKey: "productDetail.catalogFile"
			},
			en: {
				href: "/catalogs/pressure-transmitter/catalog-en.pdf",
				fileName: "catalog-en.pdf",
				labelKey: "productDetail.catalogFile"
			}
		}
	},
	{
		slug: "electromagnetic-flow-meter",
		category: "instrumentation",
		image: "/images/products/electromagnetic-flow-meter.jpg",
		titleKey: "featuredProducts.items.flowMeter.title",
		descriptionKey: "featuredProducts.items.flowMeter.description",
		technicalDescriptionKey: "productDetail.items.flowMeter.technicalDescription",
		featureKeys: [
			"productDetail.items.flowMeter.features.conductiveLiquidMeasurement",
			"productDetail.items.flowMeter.features.noMovingParts",
			"productDetail.items.flowMeter.features.automationIntegration"
		],
		specifications: [
			{
				labelKey: "productDetail.items.flowMeter.specifications.flowVelocityRange",
				value: "0.3–10 m/s"
			},
			{
				labelKey: "productDetail.items.flowMeter.specifications.nominalSize",
				value: "DN 25–300"
			},
			{
				labelKey: "productDetail.items.flowMeter.specifications.accuracy",
				value: "±0.5% of reading"
			},
			{
				labelKey: "productDetail.items.flowMeter.specifications.outputSignal",
				value: "4–20 mA / Pulse"
			},
			{
				labelKey: "productDetail.items.flowMeter.specifications.powerSupply",
				value: "24 V DC"
			},
			{
				labelKey: "productDetail.items.flowMeter.specifications.linerElectrodeMaterial",
				value: "PTFE / Stainless Steel 316L"
			}
		],
		catalog: {
			fa: {
				href: "/catalogs/electromagnetic-flow-meter/catalog-fa.pdf",
				fileName: "catalog-fa.pdf",
				labelKey: "productDetail.catalogFile"
			},
			en: {
				href: "/catalogs/electromagnetic-flow-meter/catalog-en.pdf",
				fileName: "catalog-en.pdf",
				labelKey: "productDetail.catalogFile"
			}
		}
	},
	{
		slug: "industrial-electric-motor",
		category: "electricalEquipment",
		image: "/images/products/industrial-electric-motor.jpg",
		titleKey: "featuredProducts.items.electricMotor.title",
		descriptionKey: "featuredProducts.items.electricMotor.description",
		technicalDescriptionKey: "productDetail.items.electricMotor.technicalDescription",
		featureKeys: [
			"productDetail.items.electricMotor.features.energyConversion",
			"productDetail.items.electricMotor.features.industrialApplications",
			"productDetail.items.electricMotor.features.systemIntegration"
		],
		specifications: [
			{
				labelKey: "productDetail.items.electricMotor.specifications.ratedPower",
				value: "7.5 kW"
			},
			{
				labelKey: "productDetail.items.electricMotor.specifications.ratedVoltage",
				value: "400 V AC"
			},
			{
				labelKey: "productDetail.items.electricMotor.specifications.frequency",
				value: "50 Hz"
			},
			{
				labelKey: "productDetail.items.electricMotor.specifications.ratedSpeed",
				value: "1,450 rpm"
			},
			{
				labelKey: "productDetail.items.electricMotor.specifications.protectionClass",
				value: "IP55"
			},
			{
				labelKey: "productDetail.items.electricMotor.specifications.insulationClass",
				value: "Class F"
			}
		],
		catalog: {
			fa: {
				href: "/catalogs/industrial-electric-motor/catalog-fa.pdf",
				fileName: "catalog-fa.pdf",
				labelKey: "productDetail.catalogFile"
			},
			en: {
				href: "/catalogs/industrial-electric-motor/catalog-en.pdf",
				fileName: "catalog-en.pdf",
				labelKey: "productDetail.catalogFile"
			}
		}
	},
	{
		slug: "industrial-temperature-sensor",
		category: "instrumentation",
		image: "/images/products/industrial-temperature-sensor.jpg",
		titleKey: "featuredProducts.items.temperatureSensor.title",
		descriptionKey: "featuredProducts.items.temperatureSensor.description",
		technicalDescriptionKey: "productDetail.items.temperatureSensor.technicalDescription",
		featureKeys: [
			"productDetail.items.temperatureSensor.features.measurementPrinciples",
			"productDetail.items.temperatureSensor.features.processMonitoring",
			"productDetail.items.temperatureSensor.features.systemIntegration"
		],
		specifications: [
			{
				labelKey: "productDetail.items.temperatureSensor.specifications.sensorType",
				value: "Pt100 RTD"
			},
			{
				labelKey: "productDetail.items.temperatureSensor.specifications.measurementRange",
				value: "−30 to 250 °C"
			},
			{
				labelKey: "productDetail.items.temperatureSensor.specifications.accuracyClass",
				value: "IEC 60751 Class A"
			},
			{
				labelKey: "productDetail.items.temperatureSensor.specifications.wiringConfiguration",
				value: "3-wire"
			},
			{
				labelKey: "productDetail.items.temperatureSensor.specifications.sheathMaterial",
				value: "Stainless Steel 316L"
			},
			{
				labelKey: "productDetail.items.temperatureSensor.specifications.processConnection",
				value: "1/2 in NPT"
			}
		],
		catalog: {
			fa: {
				href: "/catalogs/industrial-temperature-sensor/catalog-fa.pdf",
				fileName: "catalog-fa.pdf",
				labelKey: "productDetail.catalogFile"
			},
			en: {
				href: "/catalogs/industrial-temperature-sensor/catalog-en.pdf",
				fileName: "catalog-en.pdf",
				labelKey: "productDetail.catalogFile"
			}
		}
	}
];
// src/features/products/mappers/product.mapper.ts
var categoryMap = {
	PUMPS: "pumps",
	VALVES: "valves",
	INSTRUMENTATION: "instrumentation",
	ELECTRICAL_EQUIPMENT: "electricalEquipment"
};
var productContentBySlug = new Map(featuredProducts.map((product) => [product.slug, product]));
function mapApiProductToProduct(apiProduct) {
	const productContent = productContentBySlug.get(apiProduct.slug);
	if (!productContent) throw new Error(`Frontend content not found for product: ${apiProduct.slug}`);
	return {
		...productContent,
		category: categoryMap[apiProduct.category]
	};
}
// src/features/products/repositories/api-product.repository.ts
var PRODUCTS_ENDPOINT = `${"http://localhost:4000".replace(/\/+$/, "")}/api/products`;
var ApiProductRepository = class {
	productsRequest = null;
	getAll() {
		if (!this.productsRequest) this.productsRequest = this.fetchAll().catch((error) => {
			this.productsRequest = null;
			throw error;
		});
		return this.productsRequest;
	}
	async fetchAll() {
		const response = await fetch(PRODUCTS_ENDPOINT, { headers: { Accept: "application/json" } });
		if (!response.ok) await this.handleError(response);
		const result = await response.json();
		if (!Array.isArray(result.data)) throw new Error("Invalid products response from API.");
		return result.data.map(mapApiProductToProduct);
	}
	async getBySlug(slug) {
		const response = await fetch(`${PRODUCTS_ENDPOINT}/${encodeURIComponent(slug)}`, { headers: { Accept: "application/json" } });
		if (response.status === 404) return null;
		if (!response.ok) await this.handleError(response);
		const result = await response.json();
		if (!result.data) throw new Error("Invalid product response from API.");
		return mapApiProductToProduct(result.data);
	}
	async handleError(response) {
		let message = `Request failed with status ${response.status}.`;
		try {
			const body = await response.json();
			if (body?.error?.message) message = body.error.message;
		} catch {}
		throw new Error(message);
	}
};
// src/features/products/repositories/product-repository.factory.ts
var dataMode$2 = "api";
function createProductRepository() {
	switch (dataMode$2) {
		case "api": return new ApiProductRepository();
	}
}
var productRepository$1 = createProductRepository();
function getProductRepository() {
	return productRepository$1;
}
// src/features/products/hooks/use-products.ts
var productRepository = getProductRepository();
function useProducts(initialProducts) {
	const [products, setProducts] = useState(initialProducts);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);
	useEffect(() => {
		let isActive = true;
		async function loadProducts() {
			try {
				setIsLoading(true);
				setError(null);
				const result = await productRepository.getAll();
				if (isActive) setProducts(result);
			} catch (cause) {
				if (isActive) {
					const repositoryError = cause instanceof Error ? cause : /* @__PURE__ */ new Error("Failed to load products.");
					setError(repositoryError);
				}
			} finally {
				if (isActive) setIsLoading(false);
			}
		}
		loadProducts();
		return () => {
			isActive = false;
		};
	}, [initialProducts]);
	return {
		products,
		isLoading,
		error
	};
}
// src/components/home/FeaturedProducts.tsx
function FeaturedProducts() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const { products } = useProducts(featuredProducts);
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "featured-products-title",
		className: "\r\n        bg-white\r\n        py-20\r\n        sm:py-24\r\n        lg:py-28\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 sm:px-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "\r\n          mb-12\r\n          flex flex-col\r\n          gap-6\r\n          sm:mb-14\r\n          lg:flex-row\r\n          lg:items-end\r\n          lg:justify-between\r\n        ",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "h-px w-10 shrink-0 bg-brand-copper"
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
								children: t("featuredProducts.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "featured-products-title",
							className: "\r\n                mt-6\r\n                text-3xl font-bold leading-[1.5]\r\n                text-brand-navy\r\n                sm:text-4xl sm:leading-[1.4]\r\n                lg:text-5xl lg:leading-[1.3]\r\n              ",
							children: t("featuredProducts.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-5 max-w-2xl\r\n              text-base leading-8\r\n              text-brand-graphite\r\n              sm:text-lg sm:leading-9\r\n            ",
							children: t("featuredProducts.description")
						})
					]
				}), /* @__PURE__ */ jsxs(Link, {
					to: `/${currentLocale}/products`,
					className: "\r\n              inline-flex min-h-11\r\n              shrink-0 items-center gap-3\r\n              text-sm font-semibold\r\n              text-brand-navy\r\n              transition-colors\r\n              hover:text-brand-copper\r\n              focus-visible:outline-2\r\n              focus-visible:outline-offset-4\r\n              focus-visible:outline-brand-copper\r\n            ",
					children: [/* @__PURE__ */ jsx("span", { children: t("featuredProducts.viewAll") }), /* @__PURE__ */ jsx(DirectionArrow, {
						size: 18,
						"aria-hidden": "true"
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "\r\n          grid grid-cols-1 gap-6\r\n          sm:grid-cols-2\r\n          lg:grid-cols-3\r\n        ",
				children: products.map((product) => /* @__PURE__ */ jsxs("article", {
					className: "\r\n                group flex h-full flex-col\r\n                overflow-hidden\r\n                rounded-2xl\r\n                border border-brand-light-gray\r\n                bg-brand-off-white\r\n                shadow-sm\r\n                transition-all duration-300\r\n                hover:-translate-y-1\r\n                hover:shadow-xl\r\n                motion-reduce:transform-none\r\n              ",
					children: [/* @__PURE__ */ jsxs(Link, {
						to: `/${currentLocale}/products/${product.slug}`,
						"aria-label": `${t("featuredProducts.viewDetails")}: ${t(product.titleKey)}`,
						className: "\r\n    relative block\r\n    aspect-[4/3]\r\n    overflow-hidden\r\n    bg-brand-light-gray\r\n  ",
						children: [/* @__PURE__ */ jsx("img", {
							src: product.image,
							alt: "",
							loading: "lazy",
							decoding: "async",
							onError: (event) => {
								event.currentTarget.style.display = "none";
							},
							className: "\r\n                    h-full w-full\r\n                    object-cover\r\n                    transition-transform duration-700\r\n                    group-hover:scale-105\r\n                    motion-reduce:transition-none\r\n                  "
						}), /* @__PURE__ */ jsx("div", {
							"aria-hidden": "true",
							className: "\r\n                    pointer-events-none\r\n                    absolute inset-0\r\n                    bg-gradient-to-t\r\n                    from-brand-navy/15\r\n                    to-transparent\r\n                  "
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "\r\n                flex flex-1 flex-col\r\n                p-5 sm:p-6\r\n              ",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "\r\n                    mb-3 inline-flex w-fit\r\n                    rounded-full\r\n                    bg-brand-copper/10\r\n                    px-3 py-1\r\n                    text-xs font-semibold\r\n                    text-brand-copper\r\n                  ",
								children: t(`featuredProducts.categories.${product.category}`)
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "\r\n                  text-lg font-bold\r\n                  leading-8\r\n                  text-brand-navy\r\n                  sm:text-xl\r\n                ",
								children: t(product.titleKey)
							}),
							/* @__PURE__ */ jsx("p", {
								className: "\r\n                  mt-3\r\n                  text-sm leading-7\r\n                  text-brand-graphite\r\n                ",
								children: t(product.descriptionKey)
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-auto pt-6",
								children: /* @__PURE__ */ jsxs(Link, {
									to: `/${currentLocale}/products/${product.slug}`,
									className: "\r\n                      group/link\r\n                      inline-flex min-h-10\r\n                      items-center gap-2\r\n                      text-sm font-semibold\r\n                      text-brand-blue\r\n                      transition-colors\r\n                      hover:text-brand-copper\r\n                      focus-visible:outline-2\r\n                      focus-visible:outline-offset-4\r\n                      focus-visible:outline-brand-copper\r\n                    ",
									children: [/* @__PURE__ */ jsx("span", { children: t("featuredProducts.viewDetails") }), /* @__PURE__ */ jsx(DirectionArrow, {
										size: 17,
										"aria-hidden": "true",
										className: `
                        transition-transform duration-300
                        ${currentLocale === "fa" ? "group-hover/link:-translate-x-1" : "group-hover/link:translate-x-1"}
                      `
									})]
								})
							})
						]
					})]
				}, product.slug))
			})]
		})
	});
}
// src/features/projects/data/featured-projects.ts
var featuredProjects = [
	{
		slug: "industrial-water-system",
		titleKey: "featuredProjects.items.waterPumping.title",
		industryKey: "industries.items.waterWastewater.title",
		cardDescriptionKey: "featuredProjects.items.waterPumping.cardDescription",
		overviewKey: "featuredProjects.items.waterPumping.overview",
		scopeKey: "featuredProjects.items.waterPumping.scope",
		challengesKey: "featuredProjects.items.waterPumping.challenges",
		solutionKey: "featuredProjects.items.waterPumping.solution",
		coverImage: "/images/projects/industrial-water-system.webp",
		coverAltKey: "featuredProjects.items.waterPumping.coverAlt",
		gallery: [{
			src: "/images/projects/industrial-water-system.webp",
			altKey: "featuredProjects.items.waterPumping.gallery.main"
		}, {
			src: "/images/projects/industrial-water-system-detail.jpg",
			altKey: "featuredProjects.items.waterPumping.gallery.detail"
		}],
		equipmentKeys: [
			"featuredProjects.items.waterPumping.equipment.centrifugalPumps",
			"featuredProjects.items.waterPumping.equipment.electricMotors",
			"featuredProjects.items.waterPumping.equipment.isolationValves",
			"featuredProjects.items.waterPumping.equipment.flowMeters",
			"featuredProjects.items.waterPumping.equipment.pressureTransmitters"
		],
		relatedServiceKeys: [
			"servicesList.equipmentSupply",
			"servicesList.instrumentation",
			"servicesList.engineering"
		]
	},
	{
		slug: "flow-control-equipment-supply",
		titleKey: "featuredProjects.items.flowControl.title",
		industryKey: "industries.items.oilGas.title",
		cardDescriptionKey: "featuredProjects.items.flowControl.cardDescription",
		overviewKey: "featuredProjects.items.flowControl.overview",
		scopeKey: "featuredProjects.items.flowControl.scope",
		challengesKey: "featuredProjects.items.flowControl.challenges",
		solutionKey: "featuredProjects.items.flowControl.solution",
		coverImage: "/images/projects/flow-control-equipment.jpg",
		coverAltKey: "featuredProjects.items.flowControl.coverAlt",
		gallery: [{
			src: "/images/projects/flow-control-equipment.jpg",
			altKey: "featuredProjects.items.flowControl.gallery.main"
		}, {
			src: "/images/projects/flow-control-equipment-detail.jpg",
			altKey: "featuredProjects.items.flowControl.gallery.detail"
		}],
		equipmentKeys: [
			"featuredProjects.items.flowControl.equipment.controlValves",
			"featuredProjects.items.flowControl.equipment.gateValves",
			"featuredProjects.items.flowControl.equipment.actuators",
			"featuredProjects.items.flowControl.equipment.pressureInstruments"
		],
		relatedServiceKeys: [
			"servicesList.equipmentSupply",
			"servicesList.procurement",
			"servicesList.engineering"
		]
	},
	{
		slug: "industrial-instrumentation-package",
		titleKey: "featuredProjects.items.instrumentation.title",
		industryKey: "industries.items.petrochemical.title",
		cardDescriptionKey: "featuredProjects.items.instrumentation.cardDescription",
		overviewKey: "featuredProjects.items.instrumentation.overview",
		scopeKey: "featuredProjects.items.instrumentation.scope",
		challengesKey: "featuredProjects.items.instrumentation.challenges",
		solutionKey: "featuredProjects.items.instrumentation.solution",
		coverImage: "/images/projects/industrial-instrumentation.jpg",
		coverAltKey: "featuredProjects.items.instrumentation.coverAlt",
		gallery: [{
			src: "/images/projects/industrial-instrumentation.jpg",
			altKey: "featuredProjects.items.instrumentation.gallery.main"
		}, {
			src: "/images/projects/industrial-instrumentation-detail.webp",
			altKey: "featuredProjects.items.instrumentation.gallery.detail"
		}],
		equipmentKeys: [
			"featuredProjects.items.instrumentation.equipment.pressureTransmitters",
			"featuredProjects.items.instrumentation.equipment.temperatureSensors",
			"featuredProjects.items.instrumentation.equipment.flowMeters",
			"featuredProjects.items.instrumentation.equipment.signalAccessories"
		],
		relatedServiceKeys: [
			"servicesList.instrumentation",
			"servicesList.engineering",
			"servicesList.projectSupport"
		]
	}
];
// src/components/home/FeaturedProjects.tsx
var projectIcons = [
	Droplets,
	GitBranch,
	Gauge
];
function FeaturedProjects({ showViewAll = true, isProjectsPage = false }) {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const headingKey = isProjectsPage ? "projectsPage" : "featuredProjects";
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "featured-projects-title",
		className: "\r\n        bg-brand-off-white\r\npt-24 pb-16\r\nsm:py-20\r\nlg:py-24\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 sm:px-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "\r\n          mb-12\r\n          flex flex-col\r\n          gap-6\r\n          sm:mb-14\r\n          lg:flex-row\r\n          lg:items-end\r\n          lg:justify-between\r\n        ",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "h-px w-10 shrink-0 bg-brand-copper"
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
								children: t(`${headingKey}.eyebrow`)
							})]
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "featured-projects-title",
							className: "\r\n                mt-6\r\n                text-3xl font-bold leading-[1.5]\r\n                text-brand-navy\r\n                sm:text-4xl sm:leading-[1.4]\r\n                lg:text-5xl lg:leading-[1.3]\r\n              ",
							children: t(`${headingKey}.title`)
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-5 max-w-2xl\r\n              text-base leading-8\r\n              text-brand-graphite\r\n              sm:text-lg sm:leading-9\r\n            ",
							children: t(`${headingKey}.description`)
						})
					]
				}), showViewAll && /* @__PURE__ */ jsxs(Link, {
					to: `/${currentLocale}/projects`,
					className: "\r\n                inline-flex min-h-11\r\n                shrink-0 items-center gap-3\r\n                text-sm font-semibold\r\n                text-brand-navy\r\n                transition-colors\r\n                hover:text-brand-copper\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n              ",
					children: [/* @__PURE__ */ jsx("span", { children: t("featuredProjects.viewAll") }), /* @__PURE__ */ jsx(DirectionArrow, {
						size: 18,
						"aria-hidden": "true"
					})]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "\r\n          grid grid-cols-1 gap-6\r\n          md:grid-cols-2\r\n          xl:grid-cols-3\r\n        ",
				children: featuredProjects.map((project, index) => {
					const Icon = projectIcons[index % projectIcons.length];
					const projectPath = `/${currentLocale}/projects/${project.slug}`;
					return /* @__PURE__ */ jsxs("article", {
						className: "\r\n                  group flex h-full flex-col\r\n                  overflow-hidden\r\n                  rounded-2xl\r\n                  border border-brand-light-gray\r\n                  bg-white\r\n                  shadow-sm\r\n                  transition-all duration-300\r\n                  hover:-translate-y-1\r\n                  hover:shadow-xl\r\n                  motion-reduce:transform-none\r\n                ",
						children: [/* @__PURE__ */ jsxs(Link, {
							to: projectPath,
							"aria-label": `${t("featuredProjects.exploreCaseStudy")}: ${t(project.titleKey)}`,
							className: "\r\n    relative block\r\n    aspect-[16/10]\r\n    overflow-hidden\r\n    bg-brand-navy\r\n  ",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "\r\n                    absolute inset-0\r\n                    grid place-items-center\r\n                    text-brand-copper\r\n                  ",
									children: /* @__PURE__ */ jsx(Icon, {
										size: 64,
										strokeWidth: 1.2
									})
								}),
								/* @__PURE__ */ jsx("img", {
									src: project.coverImage,
									alt: "",
									loading: "lazy",
									decoding: "async",
									onError: (event) => {
										event.currentTarget.style.display = "none";
									},
									className: "\r\n                      absolute inset-0\r\n                      h-full w-full\r\n                      object-cover\r\n                      transition-transform duration-700\r\n                      group-hover:scale-105\r\n                      motion-reduce:transition-none\r\n                    "
								}),
								/* @__PURE__ */ jsx("div", {
									"aria-hidden": "true",
									className: "\r\n                      pointer-events-none\r\n                      absolute inset-0\r\n                      bg-gradient-to-t\r\n                      from-brand-navy/70\r\n                      via-transparent\r\n                      to-brand-navy/10\r\n                    "
								}),
								/* @__PURE__ */ jsx("span", {
									className: "\r\n                    absolute top-4 start-4\r\n                    rounded-md\r\n                    border border-white/30\r\n                    bg-brand-navy/85\r\n                    px-3 py-2\r\n                    text-xs font-semibold\r\n                    text-white\r\n                    backdrop-blur-sm\r\n                  ",
									children: t("featuredProjects.caseStudyLabel")
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "\r\n                  flex flex-1 flex-col\r\n                  p-5 sm:p-6\r\n                ",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: "\r\n                    text-xs font-semibold\r\n                    tracking-wide\r\n                    text-brand-copper\r\n                  ",
									children: t(project.industryKey)
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "\r\n                    mt-3\r\n                    text-xl font-bold\r\n                    leading-8\r\n                    text-brand-navy\r\n                  ",
									children: t(project.titleKey)
								}),
								/* @__PURE__ */ jsx("p", {
									className: "\r\n                    mt-4\r\n                    text-sm leading-7\r\n                    text-brand-graphite\r\n                  ",
									children: t(project.cardDescriptionKey)
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-auto pt-7",
									children: /* @__PURE__ */ jsxs(Link, {
										to: projectPath,
										"aria-label": `${t("featuredProjects.exploreCaseStudy")}: ${t(project.titleKey)}`,
										className: "\r\n                        group/link\r\n                        inline-flex min-h-10\r\n                        items-center gap-2\r\n                        text-sm font-semibold\r\n                        text-brand-blue\r\n                        transition-colors\r\n                        hover:text-brand-copper\r\n                        focus-visible:outline-2\r\n                        focus-visible:outline-offset-4\r\n                        focus-visible:outline-brand-copper\r\n                      ",
										children: [/* @__PURE__ */ jsx("span", { children: t("featuredProjects.exploreCaseStudy") }), /* @__PURE__ */ jsx(DirectionArrow, {
											size: 17,
											"aria-hidden": "true",
											className: `
    transition-transform duration-300
    ${currentLocale === "fa" ? "group-hover/link:-translate-x-1" : "group-hover/link:translate-x-1"}
    motion-reduce:transition-none
  `
										})]
									})
								})
							]
						})]
					}, project.slug);
				})
			})]
		})
	});
}
// src/features/approach/data/approach-steps.ts
var approachSteps = [
	{
		number: "01",
		icon: "requirements",
		titleKey: "ourApproach.steps.requirements.title",
		descriptionKey: "ourApproach.steps.requirements.description"
	},
	{
		number: "02",
		icon: "evaluation",
		titleKey: "ourApproach.steps.evaluation.title",
		descriptionKey: "ourApproach.steps.evaluation.description"
	},
	{
		number: "03",
		icon: "sourcing",
		titleKey: "ourApproach.steps.sourcing.title",
		descriptionKey: "ourApproach.steps.sourcing.description"
	},
	{
		number: "04",
		icon: "delivery",
		titleKey: "ourApproach.steps.delivery.title",
		descriptionKey: "ourApproach.steps.delivery.description"
	}
];
// src/components/home/OurApproach.tsx
var approachIcons = {
	requirements: ClipboardList,
	evaluation: ClipboardCheck,
	sourcing: PackageSearch,
	delivery: Truck
};
function OurApproach({ variant = "timeline" }) {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	return /* @__PURE__ */ jsx("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "our-approach-title",
		className: `
  py-20
  sm:py-24
  lg:py-28
  ${variant === "cards" ? "bg-brand-off-white" : "bg-white"}
`,
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 sm:px-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-14 max-w-3xl",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							className: "h-px w-10 shrink-0 bg-brand-copper"
						}), /* @__PURE__ */ jsx("p", {
							className: "\r\n              text-xs font-semibold\r\n              tracking-widest\r\n              text-brand-copper\r\n              sm:text-sm\r\n            ",
							children: t("ourApproach.eyebrow")
						})]
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "our-approach-title",
						className: "\r\n              mt-6\r\n              text-3xl font-bold leading-[1.5]\r\n              text-brand-navy\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
						children: t("ourApproach.title")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n            mt-5 max-w-2xl\r\n            text-base leading-8\r\n            text-brand-graphite\r\n            sm:text-lg sm:leading-9\r\n          ",
						children: t("ourApproach.description")
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "relative",
				children: [variant === "timeline" && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
					"aria-hidden": "true",
					className: "\r\n          absolute start-[27px]\r\n          top-7 bottom-7\r\n          w-px\r\n          bg-brand-light-gray\r\n          md:hidden\r\n        "
				}), /* @__PURE__ */ jsx("div", {
					"aria-hidden": "true",
					className: "\r\n          absolute start-[12.5%] end-[12.5%]\r\n          top-7\r\n          hidden h-px\r\n          bg-brand-light-gray\r\n          md:block\r\n        "
				})] }), /* @__PURE__ */ jsx("ol", {
					"aria-label": t("ourApproach.stepsLabel"),
					className: variant === "cards" ? `
          grid grid-cols-1
          gap-5
          sm:grid-cols-2
          lg:grid-cols-4
        ` : `
          relative grid grid-cols-1
          gap-9
          md:grid-cols-4 md:gap-6
        `,
					children: approachSteps.map((step) => {
						const Icon = approachIcons[step.icon];
						return /* @__PURE__ */ jsx("li", {
							className: variant === "cards" ? `
                flex h-full flex-col
                min-w-0
                rounded-2xl
                border border-brand-light-gray
                bg-white
                p-5
                shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-lg
                motion-reduce:transform-none
                sm:p-6
              ` : "relative z-10 min-w-0",
							children: /* @__PURE__ */ jsxs("div", {
								className: variant === "cards" ? "flex h-full flex-col gap-5" : `
                  flex items-start gap-4
                  md:flex-col
                  md:items-center
                  md:gap-5
                  md:text-center
                `,
								children: [variant === "cards" ? /* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ jsx("div", {
										className: "\r\n                    grid size-12 shrink-0\r\n                    place-items-center\r\n                    rounded-xl\r\n                    bg-brand-navy\r\n                    text-brand-copper\r\n                  ",
										children: /* @__PURE__ */ jsx(Icon, {
											size: 22,
											strokeWidth: 1.7,
											"aria-hidden": "true"
										})
									}), /* @__PURE__ */ jsx("p", {
										dir: "ltr",
										className: "\r\n                    text-sm font-bold\r\n                    tracking-widest\r\n                    text-brand-copper\r\n                  ",
										children: step.number
									})]
								}) : /* @__PURE__ */ jsx("div", {
									className: "\r\n                  relative z-10\r\n                  grid size-14 shrink-0\r\n                  place-items-center\r\n                  rounded-full\r\n                  border-4 border-white\r\n                  bg-brand-navy\r\n                  text-brand-copper\r\n                  shadow-sm\r\n                ",
									children: /* @__PURE__ */ jsx(Icon, {
										size: 23,
										strokeWidth: 1.7,
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ jsxs("div", {
									className: variant === "cards" ? "min-w-0 flex-1" : `
                    min-w-0 flex-1
                    pt-1
                    md:flex-none
                    md:pt-0
                  `,
									children: [
										variant === "timeline" && /* @__PURE__ */ jsx("p", {
											dir: "ltr",
											className: "\r\n                    text-xs font-bold\r\n                    tracking-widest\r\n                    text-brand-copper\r\n                  ",
											children: step.number
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "\r\n                  mt-2\r\n                  text-lg font-bold\r\n                  leading-8\r\n                  text-brand-navy\r\n                  sm:text-xl\r\n                ",
											children: t(step.titleKey)
										}),
										/* @__PURE__ */ jsx("p", {
											className: "\r\n                  mt-3\r\n                  text-sm leading-7\r\n                  text-brand-graphite\r\n                  md:mx-auto\r\n                ",
											children: t(step.descriptionKey)
										})
									]
								})]
							})
						}, step.number);
					})
				})]
			})]
		})
	});
}
// src/components/home/FinalCTA.tsx
function FinalCTA() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsxs("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "final-cta-title",
		className: "\r\n  relative isolate\r\n  overflow-hidden\r\n  bg-brand-navy\r\n  py-16\r\n  text-white\r\n  sm:py-20\r\n  lg:py-24\r\n",
		children: [
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute -end-24 -top-32\r\n          size-80\r\n          rounded-full\r\n          border border-white/10\r\n          sm:size-96\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute -end-12 -top-20\r\n          size-56\r\n          rounded-full\r\n          border border-brand-copper/20\r\n          sm:size-72\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				className: "\r\n        relative z-10\r\n        mx-auto\r\n        max-w-7xl\r\n        px-6 sm:px-8\r\n      ",
				children: /* @__PURE__ */ jsxs("div", {
					className: "\r\n          max-w-4xl\r\n          text-start\r\n        ",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "\r\n                h-px w-10 shrink-0\r\n                bg-brand-copper\r\n              "
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n              text-xs font-semibold\r\n              tracking-widest\r\n              text-brand-copper\r\n              sm:text-sm\r\n            ",
								children: t("finalCta.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "final-cta-title",
							className: "\r\n              mt-7\r\n              max-w-3xl\r\n              text-3xl font-bold\r\n              leading-[1.5]\r\n              text-white\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
							children: t("finalCta.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n            mt-6\r\n            max-w-2xl\r\n            text-base leading-8\r\n            text-slate-300\r\n            sm:text-lg sm:leading-9\r\n          ",
							children: t("finalCta.description")
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-9",
							children: /* @__PURE__ */ jsxs(Link, {
								to: `/${currentLocale}/request-quote`,
								className: "\r\n                group\r\n                inline-flex min-h-12\r\n                items-center justify-center\r\n                gap-3\r\n                rounded-lg\r\n                bg-brand-copper\r\n                px-7 py-3\r\n                text-sm font-semibold\r\n                text-white\r\n                shadow-sm\r\n                transition-all duration-300\r\n                hover:bg-white\r\n                hover:text-brand-navy\r\n                hover:shadow-lg\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
								children: [/* @__PURE__ */ jsx("span", { children: t("finalCta.button") }), /* @__PURE__ */ jsx(DirectionArrow, {
									size: 18,
									"aria-hidden": "true",
									className: `
                  transition-transform duration-300
                  ${currentLocale === "fa" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}
                  motion-reduce:transition-none
                `
								})]
							})
						})
					]
				})
			})
		]
	});
}
// src/components/seo/PageMetadata.tsx
var OG_IMAGE_PATH = "/images/brand/arta-engineering-og.webp";
function PageMetadata({ title, description, locale }) {
	const openGraphLocale = locale === "fa" ? "fa_IR" : "en_US";
	const imageAlt = locale === "fa" ? "آرتا انجینیرینگ؛ تأمین تجهیزات صنعتی و ارائه راهکارهای مهندسی" : "Arta Engineering - Industrial Equipment and Engineering Solutions";
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("title", { children: title }),
		/* @__PURE__ */ jsx("meta", {
			name: "description",
			content: description
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:site_name",
			content: "ARTA ENGINEERING"
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:locale",
			content: openGraphLocale
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:title",
			content: title
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:description",
			content: description
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:image",
			content: OG_IMAGE_PATH
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:image:width",
			content: "1200"
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:image:height",
			content: "630"
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:image:alt",
			content: imageAlt
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:card",
			content: "summary_large_image"
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:title",
			content: title
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:description",
			content: description
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:image",
			content: OG_IMAGE_PATH
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:image:alt",
			content: imageAlt
		})
	] });
}
// src/pages/home.tsx
var home_exports = /* @__PURE__ */ __exportAll({ default: () => home_default });
var home_default = UNSAFE_withComponentProps(function HomePage() {
	const { locale } = useParams();
	const isEnglish = locale === "en";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageMetadata, {
		title: isEnglish ? "Arta Engineering | Industrial Equipment & Engineering Solutions" : "آرتا انجینیرینگ | تأمین تجهیزات صنعتی و راهکارهای مهندسی",
		description: isEnglish ? "Explore industrial pumps, valves, instrumentation and electrical equipment, alongside engineering services and project solutions from Arta Engineering." : "آرتا انجینیرینگ؛ ارائه‌دهنده تجهیزات صنعتی شامل پمپ‌ها، شیرآلات، ابزار دقیق و تجهیزات الکتریکی، همراه با خدمات مهندسی و راهکارهای پروژه‌های صنعتی.",
		locale: isEnglish ? "en" : "fa"
	}), /* @__PURE__ */ jsxs("main", { children: [
		/* @__PURE__ */ jsx(HeroSection, {}),
		/* @__PURE__ */ jsx(CompanyIntroduction, {}),
		/* @__PURE__ */ jsx(CoreServices, {}),
		/* @__PURE__ */ jsx(IndustriesWeServe, {}),
		/* @__PURE__ */ jsx(FeaturedProducts, {}),
		/* @__PURE__ */ jsx(FeaturedProjects, {}),
		/* @__PURE__ */ jsx(OurApproach, {}),
		/* @__PURE__ */ jsx(FinalCTA, {})
	] })] });
});
// src/components/about/AboutHero.tsx
function AboutHero() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsxs("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "about-hero-title",
		className: "\r\n        relative isolate\r\n        overflow-hidden\r\n        bg-brand-navy\r\n        pt-32 pb-16\r\n        text-white\r\n        sm:pt-36 sm:pb-20\r\n        lg:pt-40 lg:pb-24\r\n      ",
		children: [
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute -end-24 -top-32\r\n          size-80\r\n          rounded-full\r\n          border border-white/10\r\n          sm:size-96\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute -end-12 -top-20\r\n          size-56\r\n          rounded-full\r\n          border border-brand-copper/20\r\n          sm:size-72\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				className: "\r\n          relative z-10\r\n          mx-auto w-full max-w-7xl\r\n          px-6 sm:px-8\r\n        ",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-4xl text-start",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "h-px w-10 shrink-0 bg-brand-copper"
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
								children: t("about.hero.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h1", {
							id: "about-hero-title",
							className: "\r\n              mt-6 max-w-4xl\r\n              text-3xl font-bold\r\n              leading-[1.5]\r\n              text-white\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
							children: t("about.hero.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-5 max-w-3xl\r\n              text-base leading-8\r\n              text-slate-300\r\n              sm:text-lg sm:leading-9\r\n            ",
							children: t("about.hero.description")
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "\r\n              mt-8 flex flex-col\r\n              items-stretch gap-4\r\n              sm:flex-row sm:items-center\r\n            ",
							children: [/* @__PURE__ */ jsxs(Link, {
								to: `/${currentLocale}/services`,
								className: "\r\n                group inline-flex min-h-12\r\n                w-full sm:w-auto\r\n                items-center justify-center gap-3\r\n                rounded-lg\r\n                bg-brand-copper\r\n                px-7 py-3\r\n                text-sm font-semibold\r\n                text-white\r\n                transition-colors duration-300\r\n                hover:bg-white hover:text-brand-navy\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
								children: [/* @__PURE__ */ jsx("span", { children: t("about.hero.exploreServices") }), /* @__PURE__ */ jsx(DirectionArrow, {
									size: 17,
									"aria-hidden": "true",
									className: "\r\n                  transition-transform duration-300\r\n                  group-hover:translate-x-1\r\n                  motion-reduce:transition-none\r\n                "
								})]
							}), /* @__PURE__ */ jsxs(Link, {
								to: `/${currentLocale}/request-quote`,
								className: "\r\n                group inline-flex min-h-12\r\n                w-full sm:w-auto\r\n                items-center justify-center gap-3\r\n                rounded-lg\r\n                border border-white/50\r\n                px-7 py-3\r\n                text-sm font-semibold\r\n                text-white\r\n                transition-colors duration-300\r\n                hover:border-brand-copper\r\n                hover:bg-brand-copper\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
								children: [/* @__PURE__ */ jsx("span", { children: t("about.hero.requestQuote") }), /* @__PURE__ */ jsx(DirectionArrow, {
									size: 17,
									"aria-hidden": "true",
									className: "\r\n                  transition-transform duration-300\r\n                  group-hover:translate-x-1\r\n                  motion-reduce:transition-none\r\n                "
								})]
							})]
						})
					]
				})
			})
		]
	});
}
// src/components/about/AboutProfile.tsx
function AboutProfile() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	return /* @__PURE__ */ jsx("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "about-profile-title",
		className: "\r\n        bg-brand-off-white\r\n        py-14\r\n        sm:py-20\r\n        lg:py-28\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "\r\n          mx-auto grid\r\n          max-w-7xl grid-cols-1\r\n          items-center gap-8\r\n          px-6 sm:px-8 sm:gap-12\r\n          lg:grid-cols-2 lg:gap-16\r\n        ",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							className: "h-px w-10 shrink-0 bg-brand-copper"
						}), /* @__PURE__ */ jsx("p", {
							className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
							children: t("about.profile.eyebrow")
						})]
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "about-profile-title",
						className: "\r\n              mt-5\r\n              text-3xl font-bold\r\n              leading-[1.5]\r\n              text-brand-navy\r\n              sm:mt-6 sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
						children: t("about.profile.title")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n              mt-5\r\n              text-base leading-7\r\n              text-brand-graphite\r\n              sm:mt-7 sm:text-lg sm:leading-9\r\n            ",
						children: t("about.profile.description")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n              mt-4\r\n              text-sm leading-7\r\n              text-brand-graphite/80\r\n              sm:mt-5 sm:text-base sm:leading-8\r\n            ",
						children: t("about.profile.supportingText")
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "relative",
				children: [/* @__PURE__ */ jsx("div", {
					"aria-hidden": "true",
					className: "\r\n              absolute -bottom-3 -end-3\r\n              h-full w-full\r\n              rounded-2xl\r\n              border border-brand-copper/40\r\n            "
				}), /* @__PURE__ */ jsx("img", {
					src: "/images/company-introduction.webp",
					alt: t("about.profile.imageAlt"),
					loading: "lazy",
					decoding: "async",
					className: "\r\n              relative z-10\r\n              aspect-[4/3]\r\n              w-full\r\n              rounded-2xl\r\n              object-cover\r\n              shadow-xl\r\n            "
				})]
			})]
		})
	});
}
// src/components/about/AboutMissionVision.tsx
function AboutMissionVision() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	return /* @__PURE__ */ jsx("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "about-mission-vision-title",
		className: "\r\n        bg-white\r\n        py-16\r\n        sm:py-20\r\n        lg:py-24\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 sm:px-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-10 max-w-3xl sm:mb-14",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsx("span", {
						"aria-hidden": "true",
						className: "h-px w-10 shrink-0 bg-brand-copper"
					}), /* @__PURE__ */ jsx("p", {
						className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
						children: t("about.missionVision.eyebrow")
					})]
				}), /* @__PURE__ */ jsx("h2", {
					id: "about-mission-vision-title",
					className: "\r\n              mt-5\r\n              text-3xl font-bold\r\n              leading-[1.5]\r\n              text-brand-navy\r\n              sm:mt-6 sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
					children: t("about.missionVision.title")
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("article", {
					"aria-labelledby": "about-mission-title",
					className: "\r\n              relative isolate overflow-hidden\r\n              rounded-2xl\r\n              bg-brand-navy\r\n              p-6\r\n              text-white\r\n              sm:p-8 lg:p-10\r\n            ",
					children: [/* @__PURE__ */ jsx("div", {
						"aria-hidden": "true",
						className: "\r\n                pointer-events-none\r\n                absolute -end-16 -top-20\r\n                size-56\r\n                rounded-full\r\n                border border-white/10\r\n              "
					}), /* @__PURE__ */ jsxs("div", {
						className: "relative z-10",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "\r\n                  grid size-14 place-items-center\r\n                  rounded-xl\r\n                  border border-brand-copper/30\r\n                  bg-brand-copper/10\r\n                  text-brand-copper\r\n                ",
								children: /* @__PURE__ */ jsx(Target, {
									size: 27,
									strokeWidth: 1.6,
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ jsx("h3", {
								id: "about-mission-title",
								className: "\r\n                  mt-7\r\n                  text-2xl font-bold\r\n                  leading-9\r\n                  text-white\r\n                  sm:text-3xl\r\n                ",
								children: t("about.missionVision.missionTitle")
							}),
							/* @__PURE__ */ jsx("p", {
								className: "\r\n                  mt-4\r\n                  max-w-xl\r\n                  text-sm leading-8\r\n                  text-slate-300\r\n                  sm:text-base sm:leading-9\r\n                ",
								children: t("about.missionVision.missionDescription")
							})
						]
					})]
				}), /* @__PURE__ */ jsxs("article", {
					"aria-labelledby": "about-vision-title",
					className: "\r\n              relative isolate overflow-hidden\r\n              rounded-2xl\r\n              border border-brand-light-gray\r\n              bg-brand-off-white\r\n              p-6\r\n              text-brand-graphite\r\n              sm:p-8 lg:p-10\r\n            ",
					children: [/* @__PURE__ */ jsx("div", {
						"aria-hidden": "true",
						className: "\r\n                pointer-events-none\r\n                absolute -end-16 -top-20\r\n                size-56\r\n                rounded-full\r\n                border border-brand-copper/15\r\n              "
					}), /* @__PURE__ */ jsxs("div", {
						className: "relative z-10",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "\r\n                  grid size-14 place-items-center\r\n                  rounded-xl\r\n                  border border-brand-copper/20\r\n                  bg-brand-copper/10\r\n                  text-brand-copper\r\n                ",
								children: /* @__PURE__ */ jsx(Eye, {
									size: 27,
									strokeWidth: 1.6,
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ jsx("h3", {
								id: "about-vision-title",
								className: "\r\n                  mt-7\r\n                  text-2xl font-bold\r\n                  leading-9\r\n                  text-brand-navy\r\n                  sm:text-3xl\r\n                ",
								children: t("about.missionVision.visionTitle")
							}),
							/* @__PURE__ */ jsx("p", {
								className: "\r\n                  mt-4\r\n                  max-w-xl\r\n                  text-sm leading-8\r\n                  text-brand-graphite\r\n                  sm:text-base sm:leading-9\r\n                ",
								children: t("about.missionVision.visionDescription")
							})
						]
					})]
				})]
			})]
		})
	});
}
// src/components/about/AboutCoreValues.tsx
var valueItems = [
	{
		key: "technicalClarity",
		Icon: ClipboardCheck
	},
	{
		key: "qualityFocus",
		Icon: Award
	},
	{
		key: "reliability",
		Icon: ShieldCheck
	},
	{
		key: "collaboration",
		Icon: UsersRound
	}
];
function AboutCoreValues() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	return /* @__PURE__ */ jsx("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "about-core-values-title",
		className: "\r\n        bg-brand-off-white\r\n        py-16\r\n        sm:py-20\r\n        lg:py-24\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 sm:px-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-10 max-w-3xl sm:mb-14",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							className: "h-px w-10 shrink-0 bg-brand-copper"
						}), /* @__PURE__ */ jsx("p", {
							className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
							children: t("about.values.eyebrow")
						})]
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "about-core-values-title",
						className: "\r\n              mt-5\r\n              text-3xl font-bold\r\n              leading-[1.5]\r\n              text-brand-navy\r\n              sm:mt-6 sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
						children: t("about.values.title")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n              mt-5 max-w-2xl\r\n              text-base leading-8\r\n              text-brand-graphite\r\n              sm:text-lg sm:leading-9\r\n            ",
						children: t("about.values.description")
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "\r\n            grid grid-cols-1 gap-5\r\n            sm:grid-cols-2\r\n            lg:grid-cols-4\r\n          ",
				children: valueItems.map(({ key, Icon }) => /* @__PURE__ */ jsxs("article", {
					className: "\r\n                flex h-full flex-col\r\n                rounded-2xl\r\n                border border-brand-light-gray\r\n                bg-white\r\n                p-6\r\n                shadow-sm\r\n                transition-all duration-300\r\n                hover:-translate-y-1\r\n                hover:shadow-lg\r\n                motion-reduce:transform-none\r\n                motion-reduce:transition-none\r\n              ",
					children: [
						/* @__PURE__ */ jsx("div", {
							"aria-hidden": "true",
							className: "\r\n                  grid size-12 place-items-center\r\n                  rounded-xl\r\n                  border border-brand-copper/20\r\n                  bg-brand-copper/10\r\n                  text-brand-copper\r\n                ",
							children: /* @__PURE__ */ jsx(Icon, {
								size: 24,
								strokeWidth: 1.7
							})
						}),
						/* @__PURE__ */ jsx("h3", {
							className: "\r\n                  mt-6\r\n                  text-lg font-bold\r\n                  leading-8\r\n                  text-brand-navy\r\n                  sm:text-xl\r\n                ",
							children: t(`about.values.items.${key}.title`)
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n                  mt-3\r\n                  text-sm leading-7\r\n                  text-brand-graphite\r\n                ",
							children: t(`about.values.items.${key}.description`)
						})
					]
				}, key))
			})]
		})
	});
}
// src/pages/about.tsx
var about_exports = /* @__PURE__ */ __exportAll({ default: () => about_default });
var about_default = UNSAFE_withComponentProps(function AboutPage() {
	const { locale } = useParams();
	const isEnglish = locale === "en";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageMetadata, {
		title: isEnglish ? "About Arta Engineering | Industrial Equipment & Engineering Services" : "درباره آرتا انجینیرینگ | تجهیزات صنعتی و خدمات مهندسی",
		description: isEnglish ? "Discover Arta Engineering, our company profile, mission, vision and core values. Learn about our approach to industrial equipment supply and engineering solutions." : "با آرتا انجینیرینگ، معرفی شرکت، مأموریت، چشم‌انداز و ارزش‌های اصلی ما آشنا شوید. درباره رویکرد ما در تأمین تجهیزات صنعتی و ارائه راهکارهای مهندسی بیشتر بدانید.",
		locale: isEnglish ? "en" : "fa"
	}), /* @__PURE__ */ jsxs("main", { children: [
		/* @__PURE__ */ jsx(AboutHero, {}),
		/* @__PURE__ */ jsx(AboutProfile, {}),
		/* @__PURE__ */ jsx(AboutMissionVision, {}),
		/* @__PURE__ */ jsx(AboutCoreValues, {}),
		/* @__PURE__ */ jsx(FinalCTA, {})
	] })] });
});
// src/pages/industries.tsx
var industries_exports = /* @__PURE__ */ __exportAll({ default: () => industries_default });
var industries_default = UNSAFE_withComponentProps(function IndustriesPage() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageMetadata, {
		title: currentLocale === "en" ? "Industries We Serve | Arta Engineering" : "صنایع تحت پوشش آرتا انجینیرینگ | راهکارهای تجهیزات صنعتی",
		description: currentLocale === "en" ? "Explore the industrial sectors served by Arta Engineering and discover equipment supply solutions tailored to different industrial applications." : "با صنایع تحت پوشش آرتا انجینیرینگ و راهکارهای تأمین تجهیزات صنعتی متناسب با نیازها و کاربردهای تخصصی هر صنعت آشنا شوید.",
		locale: currentLocale
	}), /* @__PURE__ */ jsxs("main", { children: [/* @__PURE__ */ jsx(IndustriesWeServe, { showExploreLinks: false }), /* @__PURE__ */ jsx(FinalCTA, {})] })] });
});
// src/pages/projects.tsx
var projects_exports = /* @__PURE__ */ __exportAll({ default: () => projects_default });
var projects_default = UNSAFE_withComponentProps(function ProjectsPage() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageMetadata, {
		title: currentLocale === "en" ? "Industrial Projects & Solutions | Arta Engineering" : "پروژه‌های صنعتی و راهکارهای مهندسی | آرتا انجینیرینگ",
		description: currentLocale === "en" ? "Explore Arta Engineering's industrial projects, including equipment supply, flow control solutions and industrial instrumentation packages." : "با نمونه پروژه‌های صنعتی آرتا انجینیرینگ در زمینه تأمین تجهیزات، راهکارهای کنترل جریان و بسته‌های ابزار دقیق صنعتی آشنا شوید.",
		locale: currentLocale
	}), /* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(FeaturedProjects, {
		showViewAll: false,
		isProjectsPage: true
	}) })] });
});
// src/components/services/ServicesHero.tsx
function ServicesHero() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsxs("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "services-hero-title",
		className: "\r\n        relative isolate\r\n        overflow-hidden\r\n        bg-brand-navy\r\n        pt-32 pb-16\r\n        text-white\r\n        sm:pt-36 sm:pb-20\r\n        lg:pt-40 lg:pb-24\r\n      ",
		children: [
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute -end-24 -top-32\r\n          size-80\r\n          rounded-full\r\n          border border-white/10\r\n          sm:size-96\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute -end-12 -top-20\r\n          size-56\r\n          rounded-full\r\n          border border-brand-copper/20\r\n          sm:size-72\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				className: "\r\n          relative z-10\r\n          mx-auto w-full max-w-7xl\r\n          px-6 sm:px-8\r\n        ",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-4xl text-start",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "h-px w-10 shrink-0 bg-brand-copper"
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
								children: t("servicesPage.hero.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h1", {
							id: "services-hero-title",
							className: "\r\n              mt-6 max-w-4xl\r\n              text-3xl font-bold\r\n              leading-[1.5]\r\n              text-white\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
							children: t("servicesPage.hero.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-5 max-w-3xl\r\n              text-base leading-8\r\n              text-slate-300\r\n              sm:text-lg sm:leading-9\r\n            ",
							children: t("servicesPage.hero.description")
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "\r\n              mt-8 flex flex-col\r\n              items-stretch gap-4\r\n              sm:flex-row sm:items-center\r\n            ",
							children: [/* @__PURE__ */ jsxs(Link, {
								to: `/${currentLocale}/request-quote`,
								className: "\r\n                group inline-flex min-h-12\r\n                w-full sm:w-auto\r\n                items-center justify-center gap-3\r\n                rounded-lg\r\n                bg-brand-copper\r\n                px-7 py-3\r\n                text-sm font-semibold\r\n                text-white\r\n                transition-colors duration-300\r\n                hover:bg-white hover:text-brand-navy\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
								children: [/* @__PURE__ */ jsx("span", { children: t("servicesPage.hero.primaryCta") }), /* @__PURE__ */ jsx(DirectionArrow, {
									size: 17,
									"aria-hidden": "true",
									className: "\r\n                  transition-transform duration-300\r\n                  group-hover:translate-x-1\r\n                  motion-reduce:transition-none\r\n                "
								})]
							}), /* @__PURE__ */ jsxs(Link, {
								to: "#services-catalog",
								className: "\r\n                group inline-flex min-h-12\r\n                w-full sm:w-auto\r\n                items-center justify-center gap-3\r\n                rounded-lg\r\n                border border-white/50\r\n                px-7 py-3\r\n                text-sm font-semibold\r\n                text-white\r\n                transition-colors duration-300\r\n                hover:border-brand-copper\r\n                hover:bg-brand-copper\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
								children: [/* @__PURE__ */ jsx("span", { children: t("servicesPage.hero.secondaryCta") }), /* @__PURE__ */ jsx(DirectionArrow, {
									size: 17,
									"aria-hidden": "true",
									className: "\r\n                  transition-transform duration-300\r\n                  group-hover:translate-x-1\r\n                  motion-reduce:transition-none\r\n                "
								})]
							})]
						})
					]
				})
			})
		]
	});
}
// src/components/services/ServicesCatalog.tsx
function ServicesCatalog() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	return /* @__PURE__ */ jsx("section", {
		id: "services-catalog",
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "services-catalog-title",
		className: "\r\n        scroll-mt-24\r\n        bg-white\r\n        py-20\r\n        sm:py-24\r\n        lg:py-28\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 sm:px-8",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-12 max-w-3xl sm:mb-14",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							className: "h-px w-10 shrink-0 bg-brand-copper"
						}), /* @__PURE__ */ jsx("p", {
							className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
							children: t("servicesPage.catalog.eyebrow")
						})]
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "services-catalog-title",
						className: "\r\n              mt-6\r\n              text-3xl font-bold leading-[1.5]\r\n              text-brand-navy\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
						children: t("servicesPage.catalog.title")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n              mt-5 max-w-2xl\r\n              text-base leading-8\r\n              text-brand-graphite\r\n              sm:text-lg sm:leading-9\r\n            ",
						children: t("servicesPage.catalog.description")
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "\r\n            grid grid-cols-1 gap-6\r\n            sm:grid-cols-2\r\n            lg:grid-cols-6\r\n          ",
				children: services.map((service) => {
					const Icon = service.Icon;
					return /* @__PURE__ */ jsxs("article", {
						className: `
                  group flex h-full flex-col
                  overflow-hidden
                  rounded-2xl
                  border border-brand-light-gray
                  bg-brand-off-white
                  shadow-sm
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                  motion-reduce:transform-none
                  ${service.gridClass}
                `,
						children: [/* @__PURE__ */ jsxs("div", {
							className: "\r\n                    relative aspect-[16/10]\r\n                    overflow-hidden\r\n                    bg-brand-light-gray\r\n                  ",
							children: [
								/* @__PURE__ */ jsx("div", {
									"aria-hidden": "true",
									className: "\r\n                      absolute inset-0\r\n                      grid place-items-center\r\n                      text-brand-navy/20\r\n                    ",
									children: /* @__PURE__ */ jsx(Icon, {
										size: 56,
										strokeWidth: 1.2
									})
								}),
								/* @__PURE__ */ jsx("img", {
									src: service.image,
									alt: "",
									"aria-hidden": "true",
									loading: "lazy",
									decoding: "async",
									onError: (event) => {
										event.currentTarget.style.display = "none";
									},
									className: "\r\n                      absolute inset-0\r\n                      h-full w-full\r\n                      object-cover\r\n                      transition-transform duration-700\r\n                      group-hover:scale-105\r\n                      motion-reduce:transition-none\r\n                    "
								}),
								/* @__PURE__ */ jsx("div", {
									"aria-hidden": "true",
									className: "\r\n                      pointer-events-none\r\n                      absolute inset-0\r\n                      bg-gradient-to-t\r\n                      from-brand-navy/40\r\n                      via-transparent\r\n                      to-transparent\r\n                    "
								}),
								/* @__PURE__ */ jsx("div", {
									className: "\r\n                      absolute top-4 start-4\r\n                      grid size-11 place-items-center\r\n                      rounded-lg\r\n                      bg-brand-navy/90\r\n                      text-brand-copper\r\n                      backdrop-blur-sm\r\n                    ",
									children: /* @__PURE__ */ jsx(Icon, {
										size: 21,
										strokeWidth: 1.7
									})
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "\r\n                    flex flex-1 flex-col\r\n                    p-5 sm:p-6\r\n                  ",
							children: [/* @__PURE__ */ jsx("h3", {
								className: "\r\n                      text-xl font-bold\r\n                      leading-8\r\n                      text-brand-navy\r\n                    ",
								children: t(service.titleKey)
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                      mt-4\r\n                      text-sm leading-7\r\n                      text-brand-graphite\r\n                    ",
								children: t(service.descriptionKey)
							})]
						})]
					}, service.id);
				})
			})]
		})
	});
}
// src/pages/services.tsx
var services_exports = /* @__PURE__ */ __exportAll({ default: () => services_default });
var services_default = UNSAFE_withComponentProps(function ServicesPage() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageMetadata, {
		title: currentLocale === "en" ? "Industrial Engineering Services | Arta Engineering" : "خدمات مهندسی صنعتی و تأمین تجهیزات | آرتا انجینیرینگ",
		description: currentLocale === "en" ? "Discover Arta Engineering's industrial engineering services, equipment supply solutions and project-oriented approach for industrial applications." : "با خدمات مهندسی صنعتی آرتا انجینیرینگ، راهکارهای تأمین تجهیزات و رویکرد ما در ارائه راهکارهای متناسب با پروژه‌های صنعتی آشنا شوید.",
		locale: currentLocale
	}), /* @__PURE__ */ jsxs("main", { children: [
		/* @__PURE__ */ jsx(ServicesHero, {}),
		/* @__PURE__ */ jsx(ServicesCatalog, {}),
		/* @__PURE__ */ jsx(OurApproach, { variant: "cards" }),
		/* @__PURE__ */ jsx(FinalCTA, {})
	] })] });
});
// src/pages/project-detail.tsx
var project_detail_exports = /* @__PURE__ */ __exportAll({ default: () => project_detail_default });
var project_detail_default = UNSAFE_withComponentProps(function ProjectDetailPage() {
	const { locale, slug } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const project = featuredProjects.find((item) => item.slug === slug);
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	if (!project) return /* @__PURE__ */ jsxs("main", {
		className: "\r\n        flex min-h-[60vh]\r\n        flex-col items-center\r\n        justify-center gap-5\r\n        px-6 text-center\r\n        bg-brand-off-white\r\n      ",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-3xl font-bold text-brand-navy",
				children: "404"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-brand-graphite",
				children: t("projectDetail.notFound")
			}),
			/* @__PURE__ */ jsx(Link, {
				to: `/${currentLocale}/projects`,
				className: "\r\n            text-sm font-semibold\r\n            text-brand-blue underline\r\n          ",
				children: t("projectDetail.backToProjects")
			})
		]
	});
	const projectTitle = t(project.titleKey);
	const industryLabel = t(project.industryKey);
	const projectOverview = t(project.overviewKey);
	const seoTitle = currentLocale === "en" ? `${projectTitle} | ${industryLabel} | Arta Engineering` : `${projectTitle} | ${industryLabel} | آرتا انجینیرینگ`;
	const seoDescription = currentLocale === "en" ? `${projectOverview} Explore the project scope, engineering challenges, proposed solutions and equipment involved in this illustrative industrial case study.` : `${projectOverview} با دامنه پروژه، چالش‌های مهندسی، راهکارهای پیشنهادی و تجهیزات به‌کاررفته در این نمونه پروژه مفهومی آشنا شوید.`;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageMetadata, {
		title: seoTitle,
		description: seoDescription,
		locale: currentLocale
	}), /* @__PURE__ */ jsx("main", {
		className: "\r\n      bg-brand-off-white\r\n      py-12 sm:py-16 lg:py-20\r\n    ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 sm:px-8",
			children: [
				/* @__PURE__ */ jsxs(Link, {
					to: `/${currentLocale}/projects`,
					className: "\r\n            inline-flex items-center gap-2\r\n            text-sm font-semibold\r\n            text-brand-blue\r\n            transition-colors\r\n            hover:text-brand-copper\r\n          ",
					children: [/* @__PURE__ */ jsx(DirectionArrow, {
						size: 17,
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsx("span", { children: t("projectDetail.backToProjects") })]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "\r\n          mt-7\r\n          rounded-lg\r\n          border border-brand-copper/30\r\n          bg-brand-copper/10\r\n          px-5 py-4\r\n        ",
					children: /* @__PURE__ */ jsx("p", {
						className: "\r\n            text-sm leading-7\r\n            font-medium\r\n            text-brand-navy\r\n          ",
						children: t("projectDetail.conceptNotice")
					})
				}),
				/* @__PURE__ */ jsxs("section", {
					className: "\r\n          mt-10 grid grid-cols-1\r\n          items-center gap-10\r\n          lg:grid-cols-2 lg:gap-16\r\n        ",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              text-xs font-semibold\r\n              tracking-widest\r\n              text-brand-copper\r\n              sm:text-sm\r\n            ",
							children: t("projectDetail.eyebrow")
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-5",
							children: [/* @__PURE__ */ jsx("p", {
								className: "\r\n                text-xs font-medium\r\n                text-brand-graphite\r\n              ",
								children: t("projectDetail.industry")
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                mt-2 text-sm font-semibold\r\n                text-brand-blue\r\n              ",
								children: industryLabel
							})]
						}),
						/* @__PURE__ */ jsx("h1", {
							className: "\r\n              mt-6\r\n              text-3xl font-bold leading-[1.5]\r\n              text-brand-navy\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
							children: projectTitle
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "\r\n              mt-9 text-xl font-bold\r\n              text-brand-navy\r\n            ",
							children: t("projectDetail.overview")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-4 max-w-2xl\r\n              text-base leading-8\r\n              text-brand-graphite\r\n            ",
							children: projectOverview
						})
					] }), /* @__PURE__ */ jsx("div", {
						className: "\r\n            relative overflow-hidden\r\n            rounded-2xl\r\n            border border-brand-light-gray\r\n            bg-white\r\n            shadow-sm\r\n          ",
						children: /* @__PURE__ */ jsx("img", {
							src: project.coverImage,
							alt: t(project.coverAltKey),
							fetchPriority: "high",
							className: "\r\n                aspect-[16/11]\r\n                w-full\r\n                object-cover\r\n              "
						})
					})]
				}),
				/* @__PURE__ */ jsx("section", {
					className: "mt-20",
					children: /* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 gap-6 md:grid-cols-3",
						children: [
							/* @__PURE__ */ jsxs("article", {
								className: "\r\n              rounded-2xl\r\n              border border-brand-light-gray\r\n              bg-white\r\n              p-6 sm:p-7\r\n            ",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "\r\n                text-xl font-bold\r\n                text-brand-navy\r\n              ",
									children: t("projectDetail.scope")
								}), /* @__PURE__ */ jsx("p", {
									className: "\r\n                mt-5 text-sm leading-8\r\n                text-brand-graphite\r\n              ",
									children: t(project.scopeKey)
								})]
							}),
							/* @__PURE__ */ jsxs("article", {
								className: "\r\n              rounded-2xl\r\n              border border-brand-light-gray\r\n              bg-white\r\n              p-6 sm:p-7\r\n            ",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "\r\n                text-xl font-bold\r\n                text-brand-navy\r\n              ",
									children: t("projectDetail.challenges")
								}), /* @__PURE__ */ jsx("p", {
									className: "\r\n                mt-5 text-sm leading-8\r\n                text-brand-graphite\r\n              ",
									children: t(project.challengesKey)
								})]
							}),
							/* @__PURE__ */ jsxs("article", {
								className: "\r\n              rounded-2xl\r\n              border border-brand-light-gray\r\n              bg-white\r\n              p-6 sm:p-7\r\n            ",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "\r\n                text-xl font-bold\r\n                text-brand-navy\r\n              ",
									children: t("projectDetail.proposedSolution")
								}), /* @__PURE__ */ jsx("p", {
									className: "\r\n                mt-5 text-sm leading-8\r\n                text-brand-graphite\r\n              ",
									children: t(project.solutionKey)
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ jsxs("section", {
					className: "mt-20",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "\r\n            text-2xl font-bold\r\n            text-brand-navy\r\n          ",
						children: t("projectDetail.equipmentInvolved")
					}), /* @__PURE__ */ jsx("div", {
						className: "\r\n            mt-7 flex flex-wrap\r\n            gap-3\r\n          ",
						children: project.equipmentKeys.map((key) => /* @__PURE__ */ jsx("span", {
							className: "\r\n                  rounded-lg\r\n                  border border-brand-light-gray\r\n                  bg-white\r\n                  px-4 py-3\r\n                  text-sm font-medium\r\n                  text-brand-graphite\r\n                ",
							children: t(key)
						}, key))
					})]
				}),
				/* @__PURE__ */ jsxs("section", {
					className: "mt-20",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "\r\n            text-2xl font-bold\r\n            text-brand-navy\r\n          ",
						children: t("projectDetail.gallery")
					}), /* @__PURE__ */ jsx("div", {
						className: "\r\n            mt-7 grid grid-cols-1\r\n            gap-6 sm:grid-cols-2\r\n          ",
						children: project.gallery.map((image) => /* @__PURE__ */ jsx("div", {
							className: "\r\n                  overflow-hidden\r\n                  rounded-2xl\r\n                  border border-brand-light-gray\r\n                  bg-white\r\n                ",
							children: /* @__PURE__ */ jsx("img", {
								src: image.src,
								alt: t(image.altKey),
								loading: "lazy",
								decoding: "async",
								className: "\r\n                    aspect-[16/10]\r\n                    w-full\r\n                    object-cover\r\n                    transition-transform\r\n                    duration-500\r\n                    hover:scale-105\r\n                    motion-reduce:transition-none\r\n                  "
							})
						}, image.src))
					})]
				}),
				/* @__PURE__ */ jsxs("section", {
					className: "\r\n          mt-20\r\n          border-t border-brand-light-gray\r\n          pt-10\r\n        ",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "\r\n            text-2xl font-bold\r\n            text-brand-navy\r\n          ",
						children: t("projectDetail.relatedServices")
					}), /* @__PURE__ */ jsx("div", {
						className: "\r\n            mt-6 flex flex-wrap gap-3\r\n          ",
						children: project.relatedServiceKeys.map((key) => /* @__PURE__ */ jsxs(Link, {
							to: `/${currentLocale}/services`,
							className: "\r\n                  inline-flex items-center gap-2\r\n                  rounded-lg\r\n                  border border-brand-light-gray\r\n                  bg-white\r\n                  px-4 py-3\r\n                  text-sm font-medium\r\n                  text-brand-blue\r\n                  transition-colors\r\n                  hover:border-brand-copper\r\n                  hover:text-brand-copper\r\n                ",
							children: [/* @__PURE__ */ jsx("span", { children: t(key) }), /* @__PURE__ */ jsx(DirectionArrow, {
								size: 15,
								"aria-hidden": "true"
							})]
						}, key))
					})]
				})
			]
		})
	})] });
});
// src/components/contact/ContactHero.tsx
function ContactHero() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsxs("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "contact-hero-title",
		className: "\r\n        relative isolate\r\n        overflow-hidden\r\n        bg-brand-navy\r\n        pt-32 pb-16\r\n        text-white\r\n        sm:pt-36 sm:pb-20\r\n        lg:pt-40 lg:pb-24\r\n      ",
		children: [
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute -end-24 -top-32\r\n          size-80\r\n          rounded-full\r\n          border border-white/10\r\n          sm:size-96\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute -end-12 -top-20\r\n          size-56\r\n          rounded-full\r\n          border border-brand-copper/20\r\n          sm:size-72\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				className: "\r\n          relative z-10\r\n          mx-auto w-full max-w-7xl\r\n          px-6 sm:px-8\r\n        ",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-4xl text-start",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "h-px w-10 shrink-0 bg-brand-copper"
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
								children: t("contactPage.hero.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h1", {
							id: "contact-hero-title",
							className: "\r\n              mt-6 max-w-4xl\r\n              text-3xl font-bold\r\n              leading-[1.5]\r\n              text-white\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
							children: t("contactPage.hero.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-5 max-w-3xl\r\n              text-base leading-8\r\n              text-slate-300\r\n              sm:text-lg sm:leading-9\r\n            ",
							children: t("contactPage.hero.description")
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "\r\n              mt-8 flex flex-col\r\n              items-stretch gap-4\r\n              sm:flex-row sm:items-center\r\n            ",
							children: [/* @__PURE__ */ jsxs(Link, {
								to: `/${currentLocale}/request-quote`,
								className: "\r\n                group inline-flex min-h-12\r\n                w-full sm:w-auto\r\n                items-center justify-center gap-3\r\n                rounded-lg\r\n                bg-brand-copper\r\n                px-7 py-3\r\n                text-sm font-semibold\r\n                text-white\r\n                transition-colors duration-300\r\n                hover:bg-white hover:text-brand-navy\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
								children: [/* @__PURE__ */ jsx("span", { children: t("contactPage.hero.primaryCta") }), /* @__PURE__ */ jsx(DirectionArrow, {
									size: 17,
									"aria-hidden": "true",
									className: "\r\n                  transition-transform duration-300\r\n                  group-hover:translate-x-1\r\n                  motion-reduce:transition-none\r\n                "
								})]
							}), /* @__PURE__ */ jsxs(Link, {
								to: `/${currentLocale}/services`,
								className: "\r\n                group inline-flex min-h-12\r\n                w-full sm:w-auto\r\n                items-center justify-center gap-3\r\n                rounded-lg\r\n                border border-white/50\r\n                px-7 py-3\r\n                text-sm font-semibold\r\n                text-white\r\n                transition-colors duration-300\r\n                hover:border-brand-copper\r\n                hover:bg-brand-copper\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
								children: [/* @__PURE__ */ jsx("span", { children: t("contactPage.hero.secondaryCta") }), /* @__PURE__ */ jsx(DirectionArrow, {
									size: 17,
									"aria-hidden": "true",
									className: "\r\n                  transition-transform duration-300\r\n                  group-hover:translate-x-1\r\n                  motion-reduce:transition-none\r\n                "
								})]
							})]
						})
					]
				})
			})
		]
	});
}
// src/components/contact/InquiryOptions.tsx
var inquiryOptions = [
	{
		id: "quote",
		titleKey: "contactPage.inquiryOptions.items.quote.title",
		descriptionKey: "contactPage.inquiryOptions.items.quote.description",
		actionKey: "contactPage.inquiryOptions.items.quote.action",
		path: "request-quote",
		Icon: ClipboardList
	},
	{
		id: "products",
		titleKey: "contactPage.inquiryOptions.items.products.title",
		descriptionKey: "contactPage.inquiryOptions.items.products.description",
		actionKey: "contactPage.inquiryOptions.items.products.action",
		path: "products",
		Icon: PackageSearch
	},
	{
		id: "services",
		titleKey: "contactPage.inquiryOptions.items.services.title",
		descriptionKey: "contactPage.inquiryOptions.items.services.description",
		actionKey: "contactPage.inquiryOptions.items.services.action",
		path: "services",
		Icon: DraftingCompass
	}
];
function InquiryOptions() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsx("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "inquiry-options-title",
		className: "\r\n        bg-brand-off-white\r\n        py-20\r\n        sm:py-24\r\n        lg:py-28\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 sm:px-8",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "mb-12 max-w-3xl sm:mb-14",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "h-px w-10 shrink-0 bg-brand-copper"
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
								children: t("contactPage.inquiryOptions.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "inquiry-options-title",
							className: "\r\n              mt-6\r\n              text-3xl font-bold leading-[1.5]\r\n              text-brand-navy\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
							children: t("contactPage.inquiryOptions.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-5 max-w-2xl\r\n              text-base leading-8\r\n              text-brand-graphite\r\n              sm:text-lg sm:leading-9\r\n            ",
							children: t("contactPage.inquiryOptions.description")
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "\r\n            grid grid-cols-1 gap-6\r\n            md:grid-cols-2\r\n            xl:grid-cols-3\r\n          ",
					children: inquiryOptions.map((option) => {
						const Icon = option.Icon;
						return /* @__PURE__ */ jsxs("article", {
							className: "\r\n                  group flex h-full flex-col\r\n                  rounded-2xl\r\n                  border border-brand-light-gray\r\n                  bg-white\r\n                  p-6\r\n                  shadow-sm\r\n                  transition-all duration-300\r\n                  hover:-translate-y-1\r\n                  hover:shadow-xl\r\n                  motion-reduce:transform-none\r\n                  sm:p-8\r\n                ",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "\r\n                    grid size-14\r\n                    place-items-center\r\n                    rounded-xl\r\n                    bg-brand-navy\r\n                    text-brand-copper\r\n                    transition-colors duration-300\r\n                    group-hover:bg-brand-copper\r\n                    group-hover:text-white\r\n                    motion-reduce:transition-none\r\n                  ",
									children: /* @__PURE__ */ jsx(Icon, {
										size: 25,
										strokeWidth: 1.7,
										"aria-hidden": "true"
									})
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "\r\n                    mt-7\r\n                    text-xl font-bold\r\n                    leading-8\r\n                    text-brand-navy\r\n                  ",
									children: t(option.titleKey)
								}),
								/* @__PURE__ */ jsx("p", {
									className: "\r\n                    mt-4\r\n                    text-sm leading-7\r\n                    text-brand-graphite\r\n                  ",
									children: t(option.descriptionKey)
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-auto pt-7",
									children: /* @__PURE__ */ jsxs(Link, {
										to: `/${currentLocale}/${option.path}`,
										className: "\r\n                      group/link\r\n                      inline-flex min-h-10\r\n                      items-center gap-2\r\n                      rounded-sm\r\n                      text-sm font-semibold\r\n                      text-brand-blue\r\n                      transition-colors\r\n                      hover:text-brand-copper\r\n                      focus-visible:outline-2\r\n                      focus-visible:outline-offset-4\r\n                      focus-visible:outline-brand-copper\r\n                    ",
										children: [/* @__PURE__ */ jsx("span", { children: t(option.actionKey) }), /* @__PURE__ */ jsx(DirectionArrow, {
											size: 17,
											"aria-hidden": "true",
											className: `
                        transition-transform duration-300
                        ${currentLocale === "fa" ? "group-hover/link:-translate-x-1" : "group-hover/link:translate-x-1"}
                        motion-reduce:transition-none
                      `
										})]
									})
								})
							]
						}, option.id);
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "\r\n    mt-10\r\n    flex flex-col\r\n    items-start\r\n    justify-between\r\n    gap-6\r\n    rounded-2xl\r\n    bg-brand-navy\r\n    p-6\r\n    sm:p-8\r\n    lg:flex-row\r\n    lg:items-center\r\n  ",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "max-w-2xl",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "\r\n        text-xs font-semibold\r\n        tracking-widest\r\n        text-brand-copper\r\n        sm:text-sm\r\n      ",
								children: t("contactPage.tracking.eyebrow")
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "\r\n        mt-3\r\n        text-xl font-bold\r\n        leading-8\r\n        text-white\r\n        sm:text-2xl\r\n      ",
								children: t("contactPage.tracking.title")
							}),
							/* @__PURE__ */ jsx("p", {
								className: "\r\n        mt-3\r\n        text-sm leading-7\r\n        text-slate-300\r\n      ",
								children: t("contactPage.tracking.description")
							})
						]
					}), /* @__PURE__ */ jsxs(Link, {
						to: `/${currentLocale}/track-inquiry`,
						className: "\r\n      group inline-flex min-h-12\r\n      w-full shrink-0\r\n      items-center justify-center gap-3\r\n      rounded-lg\r\n      bg-brand-copper\r\n      px-6 py-3\r\n      text-sm font-semibold\r\n      text-white\r\n      transition-colors duration-300\r\n      hover:bg-white\r\n      hover:text-brand-navy\r\n      focus-visible:outline-2\r\n      focus-visible:outline-offset-4\r\n      focus-visible:outline-brand-copper\r\n      motion-reduce:transition-none\r\n      sm:w-auto\r\n    ",
						children: [/* @__PURE__ */ jsx("span", { children: t("contactPage.tracking.action") }), /* @__PURE__ */ jsx(DirectionArrow, {
							size: 17,
							"aria-hidden": "true",
							className: "\r\n        transition-transform duration-300\r\n        group-hover:translate-x-1\r\n        motion-reduce:transition-none\r\n      "
						})]
					})]
				})
			]
		})
	});
}
// src/components/shared/StatusToast.tsx
var toastStyles = {
	error: {
		container: "bg-red-50 text-red-600",
		title: "text-red-700",
		progress: "bg-red-500",
		role: "alert"
	},
	success: {
		container: "bg-emerald-50 text-emerald-600",
		title: "text-emerald-700",
		progress: "bg-emerald-500",
		role: "status"
	},
	info: {
		container: "bg-blue-50 text-blue-600",
		title: "text-blue-700",
		progress: "bg-blue-500",
		role: "status"
	}
};
var toastIcons = {
	error: AlertCircle,
	success: CheckCircle2,
	info: Info
};
function StatusToast({ type, title, message, closeLabel, onClose }) {
	const styles = toastStyles[type];
	const Icon = toastIcons[type];
	const isError = type === "error";
	return /* @__PURE__ */ jsxs("div", {
		role: styles.role,
		"aria-live": isError ? "assertive" : "polite",
		className: "\r\n        arta-status-toast\r\n        fixed end-4 top-24 sm:top-28\r\n        z-[100]\r\n        w-[calc(100%-2rem)]\r\n        max-w-md\r\n        overflow-hidden\r\n        rounded-2xl\r\n        border border-brand-light-gray\r\n        bg-white\r\n        shadow-[0_12px_40px_rgba(18,43,67,0.16)]\r\n      ",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-start gap-3 p-4 sm:p-5",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: `
            flex size-11 shrink-0
            items-center justify-center
            rounded-xl
            ${styles.container}
          `,
					children: /* @__PURE__ */ jsx(Icon, {
						size: 23,
						"aria-hidden": "true"
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ jsx("h3", {
						className: `
              text-sm font-bold
              ${styles.title}
            `,
						children: title
					}), /* @__PURE__ */ jsx("p", {
						className: "\r\n              mt-1.5\r\n              text-sm leading-7\r\n              text-brand-graphite\r\n            ",
						children: message
					})]
				}),
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: onClose,
					"aria-label": closeLabel,
					className: "\r\n            inline-flex size-8 shrink-0\r\n            items-center justify-center\r\n            rounded-lg\r\n            text-brand-graphite/50\r\n            transition-colors\r\n            hover:bg-brand-light-gray\r\n            hover:text-brand-navy\r\n            focus-visible:outline-2\r\n            focus-visible:outline-offset-2\r\n            focus-visible:outline-brand-copper\r\n          ",
					children: /* @__PURE__ */ jsx(X, {
						size: 18,
						"aria-hidden": "true"
					})
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "h-1 w-full bg-brand-light-gray/50",
			children: /* @__PURE__ */ jsx("div", { className: `
            arta-status-toast-progress
            h-full w-full
            ${styles.progress}
          ` })
		})]
	});
}
// src/features/contact-inquiries/api/contact-inquiry.api.ts
var API_BASE_URL$2 = "http://localhost:4000";
var ContactInquiryApiError = class extends Error {
	status;
	code;
	constructor(status, code) {
		super(code);
		this.name = "ContactInquiryApiError";
		this.status = status;
		this.code = code;
	}
};
async function trackContactInquiry(input) {
	const response = await fetch(`${API_BASE_URL$2}/api/contact-inquiries/track`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			trackingCode: input.trackingCode.trim().toUpperCase(),
			email: input.email.trim().toLowerCase()
		})
	});
	const result = await response.json().catch(() => null);
	if (!response.ok) {
		const errorCode = result && "error" in result ? result.error?.code ?? "UNKNOWN_ERROR" : "UNKNOWN_ERROR";
		throw new ContactInquiryApiError(response.status, errorCode);
	}
	if (!result || !("data" in result) || !result.data) throw new ContactInquiryApiError(response.status, "INVALID_RESPONSE");
	return result.data;
}
async function previewContactInquiryAdminAction(input) {
	const response = await fetch(`${API_BASE_URL$2}/api/contact-inquiries/admin-action/preview`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			trackingCode: input.trackingCode.trim().toUpperCase(),
			token: input.token
		})
	});
	const result = await response.json().catch(() => null);
	if (!response.ok) {
		const errorCode = result && "error" in result ? result.error?.code ?? "UNKNOWN_ERROR" : "UNKNOWN_ERROR";
		throw new ContactInquiryApiError(response.status, errorCode);
	}
	if (!result || !("data" in result) || !result.data) throw new ContactInquiryApiError(response.status, "INVALID_RESPONSE");
	return result.data;
}
async function updateContactInquiryStatusFromAdminAction(input) {
	const response = await fetch(`${API_BASE_URL$2}/api/contact-inquiries/admin-action`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			trackingCode: input.trackingCode.trim().toUpperCase(),
			token: input.token,
			status: input.status
		})
	});
	const result = await response.json().catch(() => null);
	if (!response.ok) {
		const errorCode = result && "error" in result ? result.error?.code ?? "UNKNOWN_ERROR" : "UNKNOWN_ERROR";
		throw new ContactInquiryApiError(response.status, errorCode);
	}
	if (!result || !("data" in result) || !result.data) throw new ContactInquiryApiError(response.status, "INVALID_RESPONSE");
	return result.data;
}
// src/features/contact-inquiries/repositories/api-contact-inquiry.repository.ts
var API_BASE_URL$1 = "http://localhost:4000";
var ApiContactInquiryRepository = class {
	async create(input) {
		const response = await fetch(`${API_BASE_URL$1}/api/contact-inquiries`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(input)
		});
		const result = await response.json().catch(() => null);
		if (!response.ok) {
			const errorCode = result && "error" in result ? result.error?.code ?? "UNKNOWN_ERROR" : "UNKNOWN_ERROR";
			throw new ContactInquiryApiError(response.status, errorCode);
		}
		if (!result || !("data" in result) || !result.data) throw new ContactInquiryApiError(response.status, "INVALID_RESPONSE");
		return {
			mode: "api",
			data: result.data
		};
	}
	async track(input) {
		return {
			mode: "api",
			data: await trackContactInquiry(input)
		};
	}
	async previewAdminAction(input) {
		return {
			mode: "api",
			data: await previewContactInquiryAdminAction(input)
		};
	}
	async updateStatusFromAdminAction(input) {
		return {
			mode: "api",
			data: await updateContactInquiryStatusFromAdminAction(input)
		};
	}
};
// src/features/contact-inquiries/repositories/contact-inquiry-repository.factory.ts
var dataMode$1 = "api";
function createContactInquiryRepository() {
	switch (dataMode$1) {
		case "api": return new ApiContactInquiryRepository();
	}
}
var contactInquiryRepository = createContactInquiryRepository();
function getContactInquiryRepository() {
	return contactInquiryRepository;
}
function isDemoContactInquiryMode() {
	return false;
}
// src/components/contact-inquiries/ContactInquiryForm.tsx
var PENDING_IDEMPOTENCY_STORAGE_KEY = "arta:contact-inquiry:pending";
async function createSubmissionFingerprint(input) {
	const normalizedInput = JSON.stringify(input);
	const encodedInput = new TextEncoder().encode(normalizedInput);
	const digest = await crypto.subtle.digest("SHA-256", encodedInput);
	return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
function getStoredIdempotencyKey(fingerprint) {
	try {
		const storedValue = sessionStorage.getItem(PENDING_IDEMPOTENCY_STORAGE_KEY);
		if (!storedValue) return null;
		const stored = JSON.parse(storedValue);
		const isValidKey = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(stored.idempotencyKey);
		if (stored.fingerprint === fingerprint && isValidKey) return stored.idempotencyKey;
	} catch {
		return null;
	}
	return null;
}
function saveIdempotencyKey(fingerprint, idempotencyKey) {
	try {
		const storedData = {
			fingerprint,
			idempotencyKey
		};
		sessionStorage.setItem(PENDING_IDEMPOTENCY_STORAGE_KEY, JSON.stringify(storedData));
	} catch {}
}
function clearStoredIdempotencyKey(idempotencyKey) {
	try {
		const storedValue = sessionStorage.getItem(PENDING_IDEMPOTENCY_STORAGE_KEY);
		if (!storedValue) return;
		if (JSON.parse(storedValue).idempotencyKey === idempotencyKey) sessionStorage.removeItem(PENDING_IDEMPOTENCY_STORAGE_KEY);
	} catch {}
}
function ContactInquiryForm() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const [fullName, setFullName] = useState("");
	const [email, setEmail] = useState("");
	const [companyName, setCompanyName] = useState("");
	const [subject, setSubject] = useState("");
	const [message, setMessage] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submissionResult, setSubmissionResult] = useState(null);
	const [toast, setToast] = useState(null);
	const [copyStatus, setCopyStatus] = useState(null);
	useEffect(() => {
		if (!toast) return;
		const timeoutId = window.setTimeout(() => {
			setToast(null);
		}, 5500);
		return () => {
			window.clearTimeout(timeoutId);
		};
	}, [toast]);
	useEffect(() => {
		if (!copyStatus) return;
		const timeoutId = window.setTimeout(() => {
			setCopyStatus(null);
		}, 3e3);
		return () => {
			window.clearTimeout(timeoutId);
		};
	}, [copyStatus]);
	const handleSubmit = async (event) => {
		event.preventDefault();
		if (isSubmitting) return;
		setToast(null);
		setIsSubmitting(true);
		try {
			const repository = getContactInquiryRepository();
			const submissionInput = {
				fullName: fullName.trim(),
				email: email.trim().toLowerCase(),
				companyName: companyName.trim() || null,
				subject: subject.trim(),
				message: message.trim(),
				locale: currentLocale
			};
			let idempotencyKey;
			if (isDemoContactInquiryMode()) idempotencyKey = crypto.randomUUID();
			else {
				const fingerprint = await createSubmissionFingerprint(submissionInput);
				const existingKey = getStoredIdempotencyKey(fingerprint);
				idempotencyKey = existingKey ?? crypto.randomUUID();
				if (!existingKey) saveIdempotencyKey(fingerprint, idempotencyKey);
			}
			const result = await repository.create({
				...submissionInput,
				idempotencyKey
			});
			if (result.mode === "demo") {
				setToast({
					type: "info",
					title: t("contactPage.form.toast.demoTitle"),
					message: t("contactPage.form.toast.demoMessage")
				});
				return;
			}
			setSubmissionResult(result.data);
			clearStoredIdempotencyKey(idempotencyKey);
			setToast({
				type: "success",
				title: t("contactPage.form.toast.successTitle"),
				message: t("contactPage.form.toast.successMessage", { trackingCode: result.data.trackingCode })
			});
		} catch (error) {
			const isRateLimited = error instanceof ContactInquiryApiError && error.status === 429;
			setToast({
				type: "error",
				title: t("contactPage.form.toast.errorTitle"),
				message: isRateLimited ? t("contactPage.form.toast.rateLimited") : t("contactPage.form.toast.errorMessage")
			});
		} finally {
			setIsSubmitting(false);
		}
	};
	const handleCopyTrackingCode = async () => {
		if (!submissionResult) return;
		try {
			await navigator.clipboard.writeText(submissionResult.trackingCode);
			setCopyStatus("copied");
		} catch {
			setCopyStatus("error");
		}
	};
	return /* @__PURE__ */ jsxs("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "contact-inquiry-form-title",
		className: "\r\n        bg-white\r\n        py-20\r\n        sm:py-24\r\n        lg:py-28\r\n      ",
		children: [toast && /* @__PURE__ */ jsx(StatusToast, {
			type: toast.type,
			title: toast.title,
			message: toast.message,
			closeLabel: t("contactPage.form.toast.close"),
			onClose: () => setToast(null)
		}), /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-3xl px-6 sm:px-8",
			children: submissionResult ? /* @__PURE__ */ jsxs("section", {
				role: "status",
				"aria-live": "polite",
				"aria-labelledby": "contact-inquiry-confirmation-title",
				className: "\r\n              rounded-2xl\r\n              border border-brand-light-gray\r\n              bg-brand-off-white\r\n              p-6\r\n              shadow-sm\r\n              sm:p-8 lg:p-10\r\n            ",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "\r\n                grid size-14\r\n                place-items-center\r\n                rounded-xl\r\n                bg-emerald-50\r\n                text-emerald-600\r\n              ",
						children: /* @__PURE__ */ jsx(Check, {
							size: 28,
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ jsx("h2", {
						id: "contact-inquiry-confirmation-title",
						className: "\r\n                mt-6\r\n                text-2xl font-bold\r\n                leading-[1.5]\r\n                text-brand-navy\r\n                sm:text-3xl\r\n              ",
						children: t("contactPage.form.confirmation.title")
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n                mt-4\r\n                text-sm leading-7\r\n                text-brand-graphite\r\n              ",
						children: t("contactPage.form.confirmation.description")
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "\r\n                mt-8 rounded-xl\r\n                border border-brand-light-gray\r\n                bg-white\r\n                p-5\r\n              ",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-xs font-medium text-brand-graphite",
								children: t("contactPage.form.confirmation.trackingCode")
							}),
							/* @__PURE__ */ jsx("code", {
								dir: "ltr",
								className: "\r\n                  mt-3 block\r\n                  break-all\r\n                  text-base font-bold\r\n                  tracking-wide\r\n                  text-brand-navy\r\n                  sm:text-lg\r\n                ",
								children: submissionResult.trackingCode
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: handleCopyTrackingCode,
								className: "\r\n                  mt-5 inline-flex min-h-10\r\n                  items-center justify-center gap-2\r\n                  rounded-lg\r\n                  border border-brand-light-gray\r\n                  px-4 py-2\r\n                  text-sm font-semibold\r\n                  text-brand-navy\r\n                  transition-colors\r\n                  hover:border-brand-copper\r\n                  hover:text-brand-copper\r\n                  focus-visible:outline-2\r\n                  focus-visible:outline-offset-2\r\n                  focus-visible:outline-brand-copper\r\n                ",
								children: copyStatus === "copied" ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Check, {
									size: 16,
									"aria-hidden": "true"
								}), t("contactPage.form.confirmation.copied")] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Copy, {
									size: 16,
									"aria-hidden": "true"
								}), t("contactPage.form.confirmation.copy")] })
							}),
							copyStatus === "error" && /* @__PURE__ */ jsx("p", {
								role: "alert",
								className: "mt-3 text-xs text-red-600",
								children: t("contactPage.form.confirmation.copyError")
							})
						]
					}),
					/* @__PURE__ */ jsx(Link, {
						to: `/${currentLocale}/track-inquiry`,
						className: "\r\n                mt-7 inline-flex min-h-12\r\n                w-full\r\n                items-center justify-center gap-3\r\n                rounded-lg\r\n                bg-brand-copper\r\n                px-7 py-3\r\n                text-sm font-semibold\r\n                text-white\r\n                transition-colors duration-300\r\n                hover:bg-brand-navy\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                sm:w-auto\r\n                motion-reduce:transition-none\r\n              ",
						children: t("contactPage.form.confirmation.trackInquiry")
					})
				]
			}) : /* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				className: "\r\n              rounded-2xl\r\n              border border-brand-light-gray\r\n              bg-brand-off-white\r\n              p-6\r\n              shadow-sm\r\n              sm:p-8 lg:p-10\r\n            ",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "h-px w-10 shrink-0 bg-brand-copper"
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                    text-xs font-semibold\r\n                    tracking-widest\r\n                    text-brand-copper\r\n                    sm:text-sm\r\n                  ",
								children: t("contactPage.form.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "contact-inquiry-form-title",
							className: "\r\n                  mt-5\r\n                  text-2xl font-bold\r\n                  leading-[1.5]\r\n                  text-brand-navy\r\n                  sm:text-3xl\r\n                ",
							children: t("contactPage.form.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n                  mt-4\r\n                  text-sm leading-7\r\n                  text-brand-graphite\r\n                ",
							children: t("contactPage.form.description")
						})
					] }),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 space-y-6",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "contact-full-name",
								className: "\r\n                    text-sm font-semibold\r\n                    text-brand-navy\r\n                  ",
								children: t("contactPage.form.fields.fullName")
							}), /* @__PURE__ */ jsx("input", {
								id: "contact-full-name",
								name: "fullName",
								type: "text",
								autoComplete: "name",
								required: true,
								minLength: 2,
								maxLength: 150,
								value: fullName,
								onChange: (event) => setFullName(event.target.value),
								placeholder: t("contactPage.form.placeholders.fullName"),
								className: "\r\n                    mt-2 min-h-12 w-full\r\n                    rounded-lg\r\n                    border border-brand-light-gray\r\n                    bg-white\r\n                    px-4 py-3\r\n                    text-sm text-brand-graphite\r\n                    outline-none\r\n                    transition-colors\r\n                    placeholder:text-brand-graphite/50\r\n                    focus:border-brand-copper\r\n                    focus:ring-2\r\n                    focus:ring-brand-copper/10\r\n                  "
							})] }),
							/* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 gap-6 sm:grid-cols-2",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "contact-email",
									className: "\r\n                      text-sm font-semibold\r\n                      text-brand-navy\r\n                    ",
									children: t("contactPage.form.fields.email")
								}), /* @__PURE__ */ jsx("input", {
									id: "contact-email",
									name: "email",
									type: "email",
									dir: "ltr",
									autoComplete: "email",
									required: true,
									maxLength: 254,
									value: email,
									onChange: (event) => setEmail(event.target.value),
									placeholder: t("contactPage.form.placeholders.email"),
									className: "\r\n                      mt-2 min-h-12 w-full\r\n                      rounded-lg\r\n                      border border-brand-light-gray\r\n                      bg-white\r\n                      px-4 py-3\r\n                      text-sm text-brand-graphite\r\n                      outline-none\r\n                      transition-colors\r\n                      placeholder:text-brand-graphite/50\r\n                      focus:border-brand-copper\r\n                      focus:ring-2\r\n                      focus:ring-brand-copper/10\r\n                    "
								})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "contact-company-name",
									className: "\r\n                      text-sm font-semibold\r\n                      text-brand-navy\r\n                    ",
									children: t("contactPage.form.fields.companyName")
								}), /* @__PURE__ */ jsx("input", {
									id: "contact-company-name",
									name: "companyName",
									type: "text",
									autoComplete: "organization",
									maxLength: 150,
									value: companyName,
									onChange: (event) => setCompanyName(event.target.value),
									placeholder: t("contactPage.form.placeholders.companyName"),
									className: "\r\n                      mt-2 min-h-12 w-full\r\n                      rounded-lg\r\n                      border border-brand-light-gray\r\n                      bg-white\r\n                      px-4 py-3\r\n                      text-sm text-brand-graphite\r\n                      outline-none\r\n                      transition-colors\r\n                      placeholder:text-brand-graphite/50\r\n                      focus:border-brand-copper\r\n                      focus:ring-2\r\n                      focus:ring-brand-copper/10\r\n                    "
								})] })]
							}),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "contact-subject",
								className: "\r\n                    text-sm font-semibold\r\n                    text-brand-navy\r\n                  ",
								children: t("contactPage.form.fields.subject")
							}), /* @__PURE__ */ jsx("input", {
								id: "contact-subject",
								name: "subject",
								type: "text",
								required: true,
								minLength: 2,
								maxLength: 180,
								value: subject,
								onChange: (event) => setSubject(event.target.value),
								placeholder: t("contactPage.form.placeholders.subject"),
								className: "\r\n                    mt-2 min-h-12 w-full\r\n                    rounded-lg\r\n                    border border-brand-light-gray\r\n                    bg-white\r\n                    px-4 py-3\r\n                    text-sm text-brand-graphite\r\n                    outline-none\r\n                    transition-colors\r\n                    placeholder:text-brand-graphite/50\r\n                    focus:border-brand-copper\r\n                    focus:ring-2\r\n                    focus:ring-brand-copper/10\r\n                  "
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "contact-message",
								className: "\r\n                    text-sm font-semibold\r\n                    text-brand-navy\r\n                  ",
								children: t("contactPage.form.fields.message")
							}), /* @__PURE__ */ jsx("textarea", {
								id: "contact-message",
								name: "message",
								required: true,
								minLength: 10,
								maxLength: 1e4,
								rows: 6,
								value: message,
								onChange: (event) => setMessage(event.target.value),
								placeholder: t("contactPage.form.placeholders.message"),
								className: "\r\n                    mt-2 w-full\r\n                    resize-y\r\n                    rounded-lg\r\n                    border border-brand-light-gray\r\n                    bg-white\r\n                    px-4 py-3\r\n                    text-sm leading-7\r\n                    text-brand-graphite\r\n                    outline-none\r\n                    transition-colors\r\n                    placeholder:text-brand-graphite/50\r\n                    focus:border-brand-copper\r\n                    focus:ring-2\r\n                    focus:ring-brand-copper/10\r\n                  "
							})] })
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-8",
						children: /* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: isSubmitting,
							className: "\r\n                  inline-flex min-h-12\r\n                  w-full sm:w-auto\r\n                  items-center justify-center gap-3\r\n                  rounded-lg\r\n                  bg-brand-copper\r\n                  px-7 py-3\r\n                  text-sm font-semibold\r\n                  text-white\r\n                  transition-colors duration-300\r\n                  hover:bg-brand-navy\r\n                  disabled:cursor-not-allowed\r\n                  disabled:opacity-60\r\n                  focus-visible:outline-2\r\n                  focus-visible:outline-offset-4\r\n                  focus-visible:outline-brand-copper\r\n                  motion-reduce:transition-none\r\n                ",
							children: isSubmitting ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(LoaderCircle, {
								size: 18,
								className: "animate-spin",
								"aria-hidden": "true"
							}), t("contactPage.form.submitting")] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Send, {
								size: 17,
								"aria-hidden": "true"
							}), t("contactPage.form.submit")] })
						})
					})
				]
			})
		})]
	});
}
// src/pages/contact.tsx
var contact_exports = /* @__PURE__ */ __exportAll({ default: () => contact_default });
var contact_default = UNSAFE_withComponentProps(function ContactPage() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageMetadata, {
		title: currentLocale === "en" ? "Contact Arta Engineering | Industrial Equipment Inquiries" : "تماس با آرتا انجینیرینگ | ارتباط و درخواست تجهیزات صنعتی",
		description: currentLocale === "en" ? "Get in touch with Arta Engineering for industrial equipment inquiries, engineering solutions and project-related requests. Send us your inquiry through our contact form." : "برای دریافت اطلاعات درباره تجهیزات صنعتی، راهکارهای مهندسی و خدمات پروژه‌ای با آرتا انجینیرینگ در ارتباط باشید و درخواست خود را از طریق فرم تماس ارسال کنید.",
		locale: currentLocale
	}), /* @__PURE__ */ jsxs("main", { children: [
		/* @__PURE__ */ jsx(ContactHero, {}),
		/* @__PURE__ */ jsx(InquiryOptions, {}),
		/* @__PURE__ */ jsx(ContactInquiryForm, {}),
		/* @__PURE__ */ jsx(FinalCTA, {})
	] })] });
});
// src/components/products/ProductCatalog.tsx
var categoryFilters = [
	{
		value: "all",
		labelKey: "productsPage.filters.all"
	},
	{
		value: "pumps",
		labelKey: "featuredProducts.categories.pumps"
	},
	{
		value: "valves",
		labelKey: "featuredProducts.categories.valves"
	},
	{
		value: "instrumentation",
		labelKey: "featuredProducts.categories.instrumentation"
	},
	{
		value: "electricalEquipment",
		labelKey: "featuredProducts.categories.electricalEquipment"
	}
];
function ProductCatalog() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const { products } = useProducts(featuredProducts);
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedCategory, setSelectedCategory] = useState("all");
	const [sortBy, setSortBy] = useState("featured");
	const filteredProducts = useMemo(() => {
		const normalizedQuery = searchTerm.trim().normalize("NFC").toLocaleLowerCase(currentLocale);
		let result = products.filter((product) => {
			const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
			const searchableContent = [
				t(product.titleKey),
				t(product.descriptionKey),
				t(`featuredProducts.categories.${product.category}`),
				product.slug
			].join(" ").normalize("NFC").toLocaleLowerCase(currentLocale);
			const matchesSearch = normalizedQuery === "" || searchableContent.includes(normalizedQuery);
			return matchesCategory && matchesSearch;
		});
		if (sortBy === "nameAsc") result = [...result].sort((a, b) => t(a.titleKey).localeCompare(t(b.titleKey), currentLocale));
		if (sortBy === "nameDesc") result = [...result].sort((a, b) => t(b.titleKey).localeCompare(t(a.titleKey), currentLocale));
		return result;
	}, [
		searchTerm,
		selectedCategory,
		sortBy,
		currentLocale,
		t,
		products
	]);
	function resetFilters() {
		setSearchTerm("");
		setSelectedCategory("all");
		setSortBy("featured");
	}
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsx("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "products-page-title",
		className: "\r\n        bg-brand-off-white\r\npt-24 pb-16\r\nsm:py-20\r\nlg:py-24\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-7xl px-6 sm:px-8",
			children: [
				/* @__PURE__ */ jsxs("header", {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "\r\n                h-px w-10 shrink-0\r\n                bg-brand-copper\r\n              "
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n              text-xs font-semibold\r\n              tracking-widest\r\n              text-brand-copper\r\n              sm:text-sm\r\n            ",
								children: t("productsPage.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h1", {
							id: "products-page-title",
							className: "\r\n              mt-6\r\n              text-3xl font-bold\r\n              leading-[1.5]\r\n              text-brand-navy\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
							children: t("productsPage.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n            mt-5 max-w-2xl\r\n            text-base leading-8\r\n            text-brand-graphite\r\n            sm:text-lg sm:leading-9\r\n          ",
							children: t("productsPage.description")
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "\r\n          mt-12\r\n          rounded-2xl\r\n          border border-brand-light-gray\r\n          bg-white\r\n          p-5 sm:p-6\r\n        ",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "\r\n            grid grid-cols-1 gap-5\r\n            lg:grid-cols-[1fr_auto]\r\n            lg:items-end\r\n          ",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "product-search",
							className: "\r\n                  mb-3 block\r\n                  text-sm font-semibold\r\n                  text-brand-navy\r\n                ",
							children: t("productsPage.searchLabel")
						}), /* @__PURE__ */ jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ jsx(Search, {
								size: 19,
								"aria-hidden": "true",
								className: "\r\n                    absolute start-4 top-1/2\r\n                    -translate-y-1/2\r\n                    text-brand-graphite/60\r\n                  "
							}), /* @__PURE__ */ jsx("input", {
								id: "product-search",
								type: "search",
								dir: "auto",
								value: searchTerm,
								onChange: (event) => setSearchTerm(event.target.value),
								placeholder: t("productsPage.searchPlaceholder"),
								className: "\r\n                    min-h-12 w-full\r\n                    rounded-lg\r\n                    border border-brand-light-gray\r\n                    bg-brand-off-white\r\n                    ps-12 pe-4 py-3\r\n                    text-sm text-brand-navy\r\n                    outline-none\r\n                    transition-colors\r\n                    placeholder:text-brand-graphite/50\r\n                    focus:border-brand-copper\r\n                    focus:ring-2\r\n                    focus:ring-brand-copper/15\r\n                  "
							})]
						})] }), /* @__PURE__ */ jsxs("div", {
							className: "lg:w-64",
							children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "product-sort",
								className: "\r\n                  mb-3 block\r\n                  text-sm font-semibold\r\n                  text-brand-navy\r\n                ",
								children: t("productsPage.sort.label")
							}), /* @__PURE__ */ jsxs("select", {
								id: "product-sort",
								value: sortBy,
								onChange: (event) => setSortBy(event.target.value),
								className: "\r\n                  min-h-12 w-full\r\n                  rounded-lg\r\n                  border border-brand-light-gray\r\n                  bg-brand-off-white\r\n                  px-4 py-3\r\n                  text-sm text-brand-navy\r\n                  outline-none\r\n                  transition-colors\r\n                  focus:border-brand-copper\r\n                  focus:ring-2\r\n                  focus:ring-brand-copper/15\r\n                ",
								children: [
									/* @__PURE__ */ jsx("option", {
										value: "featured",
										children: t("productsPage.sort.featured")
									}),
									/* @__PURE__ */ jsx("option", {
										value: "nameAsc",
										children: t("productsPage.sort.nameAsc")
									}),
									/* @__PURE__ */ jsx("option", {
										value: "nameDesc",
										children: t("productsPage.sort.nameDesc")
									})
								]
							})]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "mt-7",
						children: [/* @__PURE__ */ jsx("p", {
							className: "\r\n              mb-3 text-sm font-semibold\r\n              text-brand-navy\r\n            ",
							children: t("productsPage.filters.label")
						}), /* @__PURE__ */ jsx("div", {
							className: "\r\n              flex flex-wrap\r\n              gap-2\r\n            ",
							children: categoryFilters.map((category) => {
								const isActive = selectedCategory === category.value;
								return /* @__PURE__ */ jsx("button", {
									type: "button",
									"aria-pressed": isActive,
									onClick: () => setSelectedCategory(category.value),
									className: `
                      min-h-10 rounded-lg
                      border px-4 py-2
                      text-sm font-medium
                      transition-colors duration-200
                      focus-visible:outline-2
                      focus-visible:outline-offset-2
                      focus-visible:outline-brand-copper
                      ${isActive ? "border-brand-navy bg-brand-navy text-white" : "border-brand-light-gray bg-white text-brand-graphite hover:border-brand-copper hover:text-brand-copper"}
                    `,
									children: t(category.labelKey)
								}, category.value);
							})
						})]
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "\r\n          mt-9 mb-6\r\n          flex flex-wrap\r\n          items-center justify-between\r\n          gap-3\r\n        ",
					children: /* @__PURE__ */ jsx("p", {
						"aria-live": "polite",
						className: "\r\n              text-sm font-medium\r\n              text-brand-graphite\r\n            ",
						children: t("productsPage.resultsCount", { count: filteredProducts.length })
					})
				}),
				filteredProducts.length > 0 ? /* @__PURE__ */ jsx("div", {
					className: "\r\n            grid grid-cols-1 gap-6\r\n            sm:grid-cols-2\r\n            lg:grid-cols-3\r\n          ",
					children: filteredProducts.map((product) => /* @__PURE__ */ jsxs("article", {
						className: "\r\n                  group flex h-full flex-col\r\n                  overflow-hidden\r\n                  rounded-2xl\r\n                  border border-brand-light-gray\r\n                  bg-white\r\n                  shadow-sm\r\n                  transition-all duration-300\r\n                  hover:-translate-y-1\r\n                  hover:shadow-xl\r\n                  motion-reduce:transform-none\r\n                ",
						children: [/* @__PURE__ */ jsx(Link, {
							to: `/${currentLocale}/products/${product.slug}`,
							"aria-label": `${t("featuredProducts.viewDetails")}: ${t(product.titleKey)}`,
							className: "\r\n    relative block\r\n    aspect-[4/3]\r\n    overflow-hidden\r\n    bg-white\r\n  ",
							children: /* @__PURE__ */ jsx("img", {
								src: product.image,
								alt: "",
								loading: "lazy",
								decoding: "async",
								onError: (event) => {
									event.currentTarget.style.display = "none";
								},
								className: "\r\n                      h-full w-full\r\n                      bg-white\r\n                      object-contain\r\n                      p-5 sm:p-6\r\n                      transition-transform duration-500\r\n                      group-hover:scale-105\r\n                      motion-reduce:transition-none\r\n                    "
							})
						}), /* @__PURE__ */ jsxs("div", {
							className: "\r\n                  flex flex-1 flex-col\r\n                  bg-brand-off-white\r\n                  p-5 sm:p-6\r\n                ",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "\r\n                    mb-4 inline-flex w-fit\r\n                    rounded-full\r\n                    bg-brand-copper/10\r\n                    px-3 py-1\r\n                    text-xs font-semibold\r\n                    text-brand-copper\r\n                  ",
									children: t(`featuredProducts.categories.${product.category}`)
								}),
								/* @__PURE__ */ jsx("h2", {
									className: "\r\n                    text-lg font-bold\r\n                    leading-8\r\n                    text-brand-navy\r\n                    sm:text-xl\r\n                  ",
									children: t(product.titleKey)
								}),
								/* @__PURE__ */ jsx("p", {
									className: "\r\n                    mt-3\r\n                    text-sm leading-7\r\n                    text-brand-graphite\r\n                  ",
									children: t(product.descriptionKey)
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-auto pt-7",
									children: /* @__PURE__ */ jsxs(Link, {
										to: `/${currentLocale}/products/${product.slug}`,
										className: "\r\n                        group/link\r\n                        inline-flex min-h-10\r\n                        items-center gap-2\r\n                        text-sm font-semibold\r\n                        text-brand-blue\r\n                        transition-colors\r\n                        hover:text-brand-copper\r\n                        focus-visible:outline-2\r\n                        focus-visible:outline-offset-4\r\n                        focus-visible:outline-brand-copper\r\n                      ",
										children: [/* @__PURE__ */ jsx("span", { children: t("featuredProducts.viewDetails") }), /* @__PURE__ */ jsx(DirectionArrow, {
											size: 17,
											"aria-hidden": "true",
											className: `
                          transition-transform duration-300
                          ${currentLocale === "fa" ? "group-hover/link:-translate-x-1" : "group-hover/link:translate-x-1"}
                        `
										})]
									})
								})
							]
						})]
					}, product.slug))
				}) : /* @__PURE__ */ jsxs("div", {
					className: "\r\n            flex min-h-72\r\n            flex-col items-center\r\n            justify-center\r\n            rounded-2xl\r\n            border border-dashed\r\n            border-brand-light-gray\r\n            bg-white\r\n            px-6 py-12\r\n            text-center\r\n          ",
					children: [
						/* @__PURE__ */ jsx(PackageSearch, {
							size: 42,
							strokeWidth: 1.4,
							"aria-hidden": "true",
							className: "text-brand-copper"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "\r\n              mt-5 text-xl font-bold\r\n              text-brand-navy\r\n            ",
							children: t("productsPage.emptyTitle")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-3 max-w-md\r\n              text-sm leading-7\r\n              text-brand-graphite\r\n            ",
							children: t("productsPage.emptyDescription")
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: resetFilters,
							className: "\r\n                mt-6 rounded-lg\r\n                bg-brand-navy\r\n                px-5 py-3\r\n                text-sm font-semibold\r\n                text-white\r\n                transition-colors\r\n                hover:bg-brand-blue\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n              ",
							children: t("productsPage.resetFilters")
						})
					]
				})
			]
		})
	});
}
// src/pages/products.tsx
var products_exports = /* @__PURE__ */ __exportAll({ default: () => products_default });
var products_default = UNSAFE_withComponentProps(function ProductsPage() {
	const { locale } = useParams();
	const isEnglish = locale === "en";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageMetadata, {
		title: isEnglish ? "Industrial Equipment Catalog | Arta Engineering" : "کاتالوگ تجهیزات صنعتی آرتا انجینیرینگ | پمپ، شیرآلات و ابزار دقیق",
		description: isEnglish ? "Explore industrial pumps, gate valves, flow meters, pressure transmitters, electric motors and temperature sensors in the Arta Engineering product catalog." : "در کاتالوگ آرتا انجینیرینگ انواع پمپ‌های صنعتی، شیرآلات، فلومتر، ترانسمیتر فشار، موتورهای الکتریکی و سنسورهای دما را مشاهده کنید.",
		locale: isEnglish ? "en" : "fa"
	}), /* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(ProductCatalog, {}) })] });
});
// src/components/products/ProductOverview.tsx
function ProductOverview({ eyebrow, title, category, description, image, imageAlt }) {
	return /* @__PURE__ */ jsxs("section", {
		"aria-labelledby": "product-title",
		className: "\r\n        grid grid-cols-1\r\n        items-center gap-10\r\n        lg:grid-cols-2\r\n        lg:gap-16\r\n      ",
		children: [/* @__PURE__ */ jsx("div", {
			className: "\r\n        overflow-hidden\r\n        rounded-2xl\r\n        border border-brand-light-gray\r\n        bg-white\r\n        shadow-sm\r\n      ",
			children: /* @__PURE__ */ jsx("img", {
				src: image,
				alt: imageAlt,
				fetchPriority: "high",
				className: "\r\n            aspect-[4/3]\r\n            w-full\r\n            bg-white\r\n            object-contain\r\n            p-6 sm:p-10\r\n          "
			})
		}), /* @__PURE__ */ jsxs("div", { children: [
			/* @__PURE__ */ jsx("p", {
				className: "\r\n          text-xs font-semibold\r\n          tracking-widest\r\n          text-brand-copper\r\n          sm:text-sm\r\n        ",
				children: eyebrow
			}),
			/* @__PURE__ */ jsx("span", {
				className: "\r\n          mt-6\r\n          inline-flex\r\n          rounded-full\r\n          bg-brand-copper/10\r\n          px-4 py-2\r\n          text-xs font-semibold\r\n          text-brand-copper\r\n        ",
				children: category
			}),
			/* @__PURE__ */ jsx("h1", {
				id: "product-title",
				className: "\r\n            mt-5\r\n            text-3xl font-bold\r\n            leading-[1.5]\r\n            text-brand-navy\r\n            sm:text-4xl\r\n            sm:leading-[1.4]\r\n          ",
				children: title
			}),
			/* @__PURE__ */ jsx("p", {
				className: "\r\n          mt-6\r\n          max-w-2xl\r\n          text-base leading-8\r\n          text-brand-graphite\r\n          sm:text-lg sm:leading-9\r\n        ",
				children: description
			})
		] })]
	});
}
// src/components/products/ProductTechnicalInfo.tsx
function ProductTechnicalInfo({ title, description }) {
	return /* @__PURE__ */ jsxs("section", {
		"aria-label": title,
		className: "\r\n        border-t border-brand-light-gray\r\n        pt-10 sm:pt-12\r\n      ",
		children: [/* @__PURE__ */ jsx("h2", {
			className: "\r\n        text-2xl font-bold\r\n        text-brand-navy\r\n        sm:text-3xl\r\n      ",
			children: title
		}), /* @__PURE__ */ jsx("p", {
			className: "\r\n        mt-6 max-w-4xl\r\n        text-base leading-8\r\n        text-brand-graphite\r\n        sm:text-lg sm:leading-9\r\n      ",
			children: description
		})]
	});
}
// src/components/products/ProductFeatures.tsx
function ProductFeatures({ title, features }) {
	return /* @__PURE__ */ jsxs("section", {
		"aria-label": title,
		className: "\r\n        border-t border-brand-light-gray\r\n        pt-10 sm:pt-12\r\n      ",
		children: [/* @__PURE__ */ jsx("h2", {
			className: "\r\n        text-2xl font-bold\r\n        text-brand-navy\r\n        sm:text-3xl\r\n      ",
			children: title
		}), /* @__PURE__ */ jsx("ul", {
			className: "\r\n        mt-7 grid grid-cols-1\r\n        gap-5 md:grid-cols-2\r\n      ",
			children: features.map((feature, index) => /* @__PURE__ */ jsxs("li", {
				className: "\r\n              flex items-start gap-3\r\n              rounded-xl\r\n              border border-brand-light-gray\r\n              bg-white\r\n              p-5\r\n            ",
				children: [/* @__PURE__ */ jsx("span", {
					className: "\r\n              mt-0.5 grid size-8\r\n              shrink-0 place-items-center\r\n              rounded-full\r\n              bg-brand-copper/10\r\n              text-brand-copper\r\n            ",
					children: /* @__PURE__ */ jsx(Check, {
						size: 17,
						"aria-hidden": "true"
					})
				}), /* @__PURE__ */ jsx("span", {
					className: "\r\n              text-sm leading-7\r\n              text-brand-graphite\r\n            ",
					children: feature
				})]
			}, index))
		})]
	});
}
// src/components/products/ProductSpecifications.tsx
function ProductSpecifications({ title, parameterLabel, valueLabel, specifications, valueAlignment }) {
	if (specifications.length === 0) return null;
	return /* @__PURE__ */ jsxs("section", {
		"aria-label": title,
		className: "\r\n        border-t border-brand-light-gray\r\n        pt-10 sm:pt-12\r\n      ",
		children: [/* @__PURE__ */ jsx("h2", {
			className: "\r\n        text-2xl font-bold\r\n        text-brand-navy\r\n        sm:text-3xl\r\n      ",
			children: title
		}), /* @__PURE__ */ jsx("div", {
			className: "\r\n    mt-7\r\n    overflow-hidden\r\n    rounded-xl\r\n    border border-brand-light-gray\r\n    bg-white\r\n  ",
			children: /* @__PURE__ */ jsx("div", {
				className: "\r\n      overflow-x-auto\r\n      overscroll-x-contain\r\n    ",
				children: /* @__PURE__ */ jsxs("table", {
					className: "\r\n          w-full min-w-[320px]\r\n          border-collapse\r\n          text-start\r\n        ",
					children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
						className: "bg-brand-navy text-white",
						children: [/* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "\r\n    px-5 py-4\r\n    text-start text-sm font-semibold\r\n  ",
							children: parameterLabel
						}), /* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "\r\n    px-5 py-4\r\n    text-start text-sm font-semibold\r\n  ",
							children: valueLabel
						})]
					}) }), /* @__PURE__ */ jsx("tbody", { children: specifications.map((specification, index) => /* @__PURE__ */ jsxs("tr", {
						className: "\r\n                  border-t border-brand-light-gray\r\n                  even:bg-brand-off-white\r\n                ",
						children: [/* @__PURE__ */ jsx("td", {
							className: "\r\n                  px-5 py-4\r\n                  text-sm font-medium\r\n                  text-brand-navy\r\n                ",
							children: specification.label
						}), /* @__PURE__ */ jsx("td", {
							className: `
    px-5 py-4
    text-sm text-brand-graphite
    ${valueAlignment === "right" ? "text-right" : "text-left"}
    [direction:ltr]
  `,
							children: specification.value
						})]
					}, `${specification.label}-${index}`)) })]
				})
			})
		})]
	});
}
// src/components/products/ProductCatalogDownload.tsx
function ProductCatalogDownload({ title, fileName, href }) {
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "product-catalog-title",
		className: "\r\n    border-t border-brand-light-gray\r\n    pt-10 sm:pt-12\r\n  ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "\r\n        flex flex-col gap-5\r\n        rounded-2xl\r\n        border border-brand-light-gray\r\n        bg-white\r\n        p-6\r\n        sm:flex-row\r\n        sm:items-center\r\n        sm:justify-between\r\n      ",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ jsx("span", {
					className: "\r\n            grid size-12 shrink-0\r\n            place-items-center\r\n            rounded-xl\r\n            bg-brand-copper/10\r\n            text-brand-copper\r\n          ",
					children: /* @__PURE__ */ jsx(FileDown, {
						size: 23,
						"aria-hidden": "true"
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ jsx("h2", {
						id: "product-catalog-title",
						className: "\r\n              text-lg font-bold\r\n              text-brand-navy\r\n            ",
						children: title
					}), /* @__PURE__ */ jsx("p", {
						dir: "ltr",
						className: "\r\n    mt-1 text-xs\r\n    text-brand-graphite\r\n    [overflow-wrap:anywhere]\r\n  ",
						children: fileName
					})]
				})]
			}), /* @__PURE__ */ jsxs("a", {
				href,
				download: fileName,
				className: "\r\n            inline-flex min-h-11\r\n            items-center justify-center\r\n            gap-2 rounded-lg\r\n            bg-brand-navy\r\n            px-5 py-3\r\n            text-sm font-semibold\r\n            text-white\r\n            transition-colors\r\n            hover:bg-brand-blue\r\n            focus-visible:outline-2\r\n            focus-visible:outline-offset-4\r\n            focus-visible:outline-brand-copper\r\n          ",
				children: [/* @__PURE__ */ jsx(FileDown, {
					size: 17,
					"aria-hidden": "true"
				}), title]
			})]
		})
	});
}
// src/components/products/ProductQuoteCTA.tsx
function ProductQuoteCTA({ title, href, locale }) {
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "product-quote-cta-title",
		className: "\r\n    relative isolate\r\n    overflow-hidden\r\n    rounded-2xl\r\n    bg-brand-navy\r\n    px-6 py-10\r\n    sm:px-10 sm:py-12\r\n  ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "\r\n        relative z-10\r\n        flex flex-col\r\n        gap-6\r\n        sm:flex-row\r\n        sm:items-center\r\n        sm:justify-between\r\n      ",
			children: [/* @__PURE__ */ jsx("h2", {
				id: "product-quote-cta-title",
				className: "\r\n          max-w-2xl\r\n          text-xl font-bold\r\n          leading-9 text-white\r\n          sm:text-2xl\r\n        ",
				children: title
			}), /* @__PURE__ */ jsxs(Link, {
				to: href,
				className: "\r\n            inline-flex min-h-12\r\n            shrink-0 items-center\r\n            justify-center gap-3\r\n            rounded-lg\r\n            bg-brand-copper\r\n            px-6 py-3\r\n            text-sm font-semibold\r\n            text-white\r\n            transition-colors duration-300\r\n            hover:bg-white\r\n            hover:text-brand-navy\r\n            focus-visible:outline-2\r\n            focus-visible:outline-offset-4\r\n            focus-visible:outline-brand-copper\r\n          ",
				children: [/* @__PURE__ */ jsx("span", { children: title }), /* @__PURE__ */ jsx(locale === "fa" ? ArrowLeft : ArrowRight, {
					size: 18,
					"aria-hidden": "true"
				})]
			})]
		})
	});
}
// src/pages/product-detail.tsx
var product_detail_exports = /* @__PURE__ */ __exportAll({ default: () => product_detail_default });
var product_detail_default = UNSAFE_withComponentProps(function ProductDetailPage() {
	const { locale, slug } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const { products } = useProducts(featuredProducts);
	const product = products.find((item) => item.slug === slug);
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	if (!product) return /* @__PURE__ */ jsxs("main", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		className: "\r\n          flex min-h-[60vh]\r\n          flex-col items-center\r\n          justify-center gap-5\r\n          bg-brand-off-white\r\n          px-6 text-center\r\n        ",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "\r\n          text-3xl font-bold\r\n          text-brand-navy\r\n        ",
				children: "404"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-brand-graphite",
				children: t("productDetail.notFound")
			}),
			/* @__PURE__ */ jsxs(Link, {
				to: `/${currentLocale}/products`,
				className: "\r\n            inline-flex items-center gap-2\r\n            text-sm font-semibold\r\n            text-brand-blue\r\n          ",
				children: [/* @__PURE__ */ jsx(DirectionArrow, {
					size: 17,
					"aria-hidden": "true"
				}), t("productDetail.backToProducts")]
			})
		]
	});
	const productTitle = t(product.titleKey);
	const productDescription = t(product.descriptionKey);
	const categoryLabel = t(`featuredProducts.categories.${product.category}`);
	const seoTitle = currentLocale === "en" ? `${productTitle} | ${categoryLabel} | Arta Engineering` : `${productTitle} | ${categoryLabel} | آرتا انجینیرینگ`;
	const seoDescription = currentLocale === "en" ? `${productDescription} Learn more about ${productTitle}, its product details and available technical information from Arta Engineering.` : `${productDescription} اطلاعات بیشتر درباره ${productTitle}، جزئیات محصول و مشخصات فنی موجود را در آرتا انجینیرینگ مشاهده کنید.`;
	const features = (product.featureKeys ?? []).map((key) => t(key));
	const specifications = (product.specifications ?? []).map((specification) => ({
		label: t(specification.labelKey),
		value: specification.value
	}));
	const catalog = product.catalog?.[currentLocale];
	const quoteHref = `/${currentLocale}/request-quote?product=${encodeURIComponent(product.slug)}`;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageMetadata, {
		title: seoTitle,
		description: seoDescription,
		locale: currentLocale
	}), /* @__PURE__ */ jsx("main", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		className: "\r\n        bg-brand-off-white\r\n        py-12\r\n        sm:py-16\r\n        lg:py-20\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "\r\n        mx-auto max-w-7xl\r\n        px-6 sm:px-8\r\n      ",
			children: [
				/* @__PURE__ */ jsx("nav", {
					"aria-label": "Breadcrumb",
					className: "mb-9",
					children: /* @__PURE__ */ jsxs(Link, {
						to: `/${currentLocale}/products`,
						className: "\r\n              inline-flex items-center gap-2\r\n              text-sm font-medium\r\n              text-brand-blue\r\n              transition-colors\r\n              hover:text-brand-copper\r\n            ",
						children: [/* @__PURE__ */ jsx(DirectionArrow, {
							size: 17,
							"aria-hidden": "true"
						}), t("productDetail.backToProducts")]
					})
				}),
				/* @__PURE__ */ jsx(ProductOverview, {
					eyebrow: t("productDetail.eyebrow"),
					title: productTitle,
					category: categoryLabel,
					description: productDescription,
					image: product.image,
					imageAlt: t(product.titleKey)
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "\r\n          mt-16 space-y-12\r\n          sm:mt-20 sm:space-y-14\r\n        ",
					children: [
						product.technicalDescriptionKey && /* @__PURE__ */ jsx(ProductTechnicalInfo, {
							title: t("productDetail.technicalDescription"),
							description: t(product.technicalDescriptionKey)
						}),
						features.length > 0 && /* @__PURE__ */ jsx(ProductFeatures, {
							title: t("productDetail.keyFeatures"),
							features
						}),
						specifications.length > 0 && /* @__PURE__ */ jsx(ProductSpecifications, {
							title: t("productDetail.specifications"),
							parameterLabel: t("productDetail.specificationParameter"),
							valueLabel: t("productDetail.specificationValue"),
							specifications,
							valueAlignment: currentLocale === "fa" ? "right" : "left"
						}),
						catalog && /* @__PURE__ */ jsx(ProductCatalogDownload, {
							title: t(catalog.labelKey),
							fileName: catalog.fileName,
							href: catalog.href
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-16 sm:mt-20",
					children: /* @__PURE__ */ jsx(ProductQuoteCTA, {
						title: t("productDetail.requestQuote"),
						href: quoteHref,
						locale: currentLocale
					})
				})
			]
		})
	})] });
});
// src/components/request-quote/QuoteHero.tsx
function QuoteHero({ eyebrow, title, description }) {
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "quote-hero-title",
		className: "\r\n    border-b border-brand-light-gray\r\n    bg-brand-navy\r\n    pt-24 pb-16\r\n    sm:pt-28 sm:pb-20\r\n    lg:pt-34 lg:pb-24\r\n  ",
		children: /* @__PURE__ */ jsx("div", {
			className: "\r\n          mx-auto max-w-7xl\r\n          px-6 sm:px-8\r\n        ",
			children: /* @__PURE__ */ jsxs("div", {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "\r\n              text-xs font-semibold\r\n              tracking-widest\r\n              text-brand-copper\r\n              sm:text-sm\r\n            ",
						children: eyebrow
					}),
					/* @__PURE__ */ jsx("h1", {
						id: "quote-hero-title",
						className: "\r\n              mt-5\r\n              text-3xl font-bold\r\n              leading-[1.5]\r\n              text-white\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
						children: title
					}),
					/* @__PURE__ */ jsx("p", {
						className: "\r\n              mt-6 max-w-2xl\r\n              text-sm leading-8\r\n              text-white/75\r\n              sm:text-base\r\n            ",
						children: description
					})
				]
			})
		})
	});
}
// src/components/request-quote/ContactInformation.tsx
function ContactInformation({ locale, values, onFieldChange }) {
	const { t } = useTranslation("common", { lng: locale === "en" ? "en" : "fa" });
	const inputClassName = `
    mt-2 min-h-12 w-full
    rounded-lg border border-brand-light-gray
    bg-brand-off-white
    px-4 py-3
    text-sm text-brand-graphite
    outline-none transition-colors
    placeholder:text-brand-graphite/50
    focus:border-brand-copper
    focus:ring-2 focus:ring-brand-copper/10
  `;
	return /* @__PURE__ */ jsxs("fieldset", { children: [
		/* @__PURE__ */ jsx("legend", {
			className: "\r\n          text-lg font-bold\r\n          text-brand-navy\r\n          sm:text-xl\r\n        ",
			children: t("quotePage.contactSection")
		}),
		/* @__PURE__ */ jsx("p", {
			className: "mt-2 text-sm leading-7 text-brand-graphite",
			children: t("quotePage.contactSectionDescription")
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
					htmlFor: "quote-first-name",
					className: "text-sm font-medium text-brand-navy",
					children: [t("quotePage.fields.firstName"), " *"]
				}), /* @__PURE__ */ jsx("input", {
					id: "quote-first-name",
					name: "firstName",
					type: "text",
					autoComplete: "given-name",
					dir: "auto",
					required: true,
					value: values.firstName,
					onChange: (event) => onFieldChange("firstName", event.target.value),
					placeholder: t("quotePage.fields.firstNamePlaceholder"),
					className: inputClassName
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
					htmlFor: "quote-last-name",
					className: "text-sm font-medium text-brand-navy",
					children: [t("quotePage.fields.lastName"), " *"]
				}), /* @__PURE__ */ jsx("input", {
					id: "quote-last-name",
					name: "lastName",
					type: "text",
					autoComplete: "family-name",
					dir: "auto",
					required: true,
					value: values.lastName,
					onChange: (event) => onFieldChange("lastName", event.target.value),
					placeholder: t("quotePage.fields.lastNamePlaceholder"),
					className: inputClassName
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
					htmlFor: "quote-email",
					className: "text-sm font-medium text-brand-navy",
					children: [t("quotePage.fields.email"), " *"]
				}), /* @__PURE__ */ jsx("input", {
					id: "quote-email",
					name: "email",
					type: "email",
					autoComplete: "email",
					dir: "ltr",
					required: true,
					value: values.email,
					onChange: (event) => onFieldChange("email", event.target.value),
					placeholder: t("quotePage.fields.emailPlaceholder"),
					className: inputClassName
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
					htmlFor: "quote-phone",
					className: "text-sm font-medium text-brand-navy",
					children: [t("quotePage.fields.phone"), /* @__PURE__ */ jsxs("span", {
						className: "ms-1 text-xs text-brand-graphite/60",
						children: [
							"(",
							t("quotePage.optional"),
							")"
						]
					})]
				}), /* @__PURE__ */ jsx("input", {
					id: "quote-phone",
					name: "phone",
					type: "tel",
					autoComplete: "tel",
					inputMode: "tel",
					dir: "ltr",
					value: values.phone,
					onChange: (event) => onFieldChange("phone", event.target.value),
					placeholder: t("quotePage.fields.phonePlaceholder"),
					className: inputClassName
				})] })
			]
		})
	] });
}
// src/components/request-quote/CompanyInformation.tsx
function CompanyInformation({ locale, values, onFieldChange }) {
	const { t } = useTranslation("common", { lng: locale === "en" ? "en" : "fa" });
	const inputClassName = `
    mt-2 min-h-12 w-full
    rounded-lg border border-brand-light-gray
    bg-brand-off-white
    px-4 py-3
    text-sm text-brand-graphite
    outline-none transition-colors
    placeholder:text-brand-graphite/50
    focus:border-brand-copper
    focus:ring-2 focus:ring-brand-copper/10
  `;
	return /* @__PURE__ */ jsxs("fieldset", { children: [
		/* @__PURE__ */ jsx("legend", {
			className: "\r\n          text-lg font-bold\r\n          text-brand-navy\r\n          sm:text-xl\r\n        ",
			children: t("quotePage.companySection")
		}),
		/* @__PURE__ */ jsx("p", {
			className: "mt-2 text-sm leading-7 text-brand-graphite",
			children: t("quotePage.companySectionDescription")
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
					htmlFor: "quote-company",
					className: "text-sm font-medium text-brand-navy",
					children: [t("quotePage.fields.companyName"), /* @__PURE__ */ jsxs("span", {
						className: "ms-1 text-xs text-brand-graphite/60",
						children: [
							"(",
							t("quotePage.optional"),
							")"
						]
					})]
				}), /* @__PURE__ */ jsx("input", {
					id: "quote-company",
					name: "companyName",
					type: "text",
					autoComplete: "organization",
					dir: "auto",
					value: values.companyName,
					onChange: (event) => onFieldChange("companyName", event.target.value),
					placeholder: t("quotePage.fields.companyNamePlaceholder"),
					className: inputClassName
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
					htmlFor: "quote-country",
					className: "text-sm font-medium text-brand-navy",
					children: [t("quotePage.fields.country"), /* @__PURE__ */ jsxs("span", {
						className: "ms-1 text-xs text-brand-graphite/60",
						children: [
							"(",
							t("quotePage.optional"),
							")"
						]
					})]
				}), /* @__PURE__ */ jsx("input", {
					id: "quote-country",
					name: "country",
					type: "text",
					autoComplete: "country-name",
					dir: "auto",
					value: values.country,
					onChange: (event) => onFieldChange("country", event.target.value),
					placeholder: t("quotePage.fields.countryPlaceholder"),
					className: inputClassName
				})] }),
				/* @__PURE__ */ jsxs("div", {
					className: "sm:col-span-2",
					children: [/* @__PURE__ */ jsxs("label", {
						htmlFor: "quote-job-title",
						className: "text-sm font-medium text-brand-navy",
						children: [t("quotePage.fields.jobTitle"), /* @__PURE__ */ jsxs("span", {
							className: "ms-1 text-xs text-brand-graphite/60",
							children: [
								"(",
								t("quotePage.optional"),
								")"
							]
						})]
					}), /* @__PURE__ */ jsx("input", {
						id: "quote-job-title",
						name: "jobTitle",
						type: "text",
						autoComplete: "organization-title",
						dir: "auto",
						value: values.jobTitle,
						onChange: (event) => onFieldChange("jobTitle", event.target.value),
						placeholder: t("quotePage.fields.jobTitlePlaceholder"),
						className: inputClassName
					})]
				})
			]
		})
	] });
}
// src/components/request-quote/ProductRequirements.tsx
function ProductRequirements({ locale, products, values, onFieldChange }) {
	const { t } = useTranslation("common", { lng: locale === "en" ? "en" : "fa" });
	const inputClassName = `
    mt-2 min-h-12 w-full
    rounded-lg border border-brand-light-gray
    bg-brand-off-white
    px-4 py-3
    text-sm text-brand-graphite
    outline-none transition-colors
    focus:border-brand-copper
    focus:ring-2 focus:ring-brand-copper/10
  `;
	return /* @__PURE__ */ jsxs("fieldset", { children: [
		/* @__PURE__ */ jsx("legend", {
			className: "\r\n          text-lg font-bold\r\n          text-brand-navy\r\n          sm:text-xl\r\n        ",
			children: t("quotePage.productSection")
		}),
		/* @__PURE__ */ jsx("p", {
			className: "mt-2 text-sm leading-7 text-brand-graphite",
			children: t("quotePage.productSectionDescription")
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "sm:col-span-2",
					children: [/* @__PURE__ */ jsxs("label", {
						htmlFor: "quote-product",
						className: "text-sm font-medium text-brand-navy",
						children: [t("quotePage.fields.product"), " *"]
					}), /* @__PURE__ */ jsxs("select", {
						id: "quote-product",
						name: "productSlug",
						required: true,
						value: values.productSlug,
						onChange: (event) => onFieldChange("productSlug", event.target.value),
						className: inputClassName,
						children: [/* @__PURE__ */ jsx("option", {
							value: "",
							children: t("quotePage.fields.productPlaceholder")
						}), products.map((product) => /* @__PURE__ */ jsx("option", {
							value: product.slug,
							children: t(product.titleKey)
						}, product.slug))]
					})]
				}),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
					htmlFor: "quote-quantity",
					className: "text-sm font-medium text-brand-navy",
					children: [t("quotePage.fields.quantity"), /* @__PURE__ */ jsxs("span", {
						className: "ms-1 text-xs text-brand-graphite/60",
						children: [
							"(",
							t("quotePage.optional"),
							")"
						]
					})]
				}), /* @__PURE__ */ jsx("input", {
					id: "quote-quantity",
					name: "quantity",
					type: "number",
					min: "1",
					step: "1",
					inputMode: "numeric",
					dir: "ltr",
					value: values.quantity,
					onChange: (event) => onFieldChange("quantity", event.target.value),
					placeholder: t("quotePage.fields.quantityPlaceholder"),
					className: inputClassName
				})] }),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
					htmlFor: "quote-request-type",
					className: "text-sm font-medium text-brand-navy",
					children: [t("quotePage.fields.requestType"), " *"]
				}), /* @__PURE__ */ jsxs("select", {
					id: "quote-request-type",
					name: "requestType",
					required: true,
					value: values.requestType,
					onChange: (event) => onFieldChange("requestType", event.target.value),
					className: inputClassName,
					children: [
						/* @__PURE__ */ jsx("option", {
							value: "",
							children: t("quotePage.fields.requestTypePlaceholder")
						}),
						/* @__PURE__ */ jsx("option", {
							value: "quotation",
							children: t("quotePage.requestTypes.quotation")
						}),
						/* @__PURE__ */ jsx("option", {
							value: "technicalConsultation",
							children: t("quotePage.requestTypes.technicalConsultation")
						}),
						/* @__PURE__ */ jsx("option", {
							value: "productAvailability",
							children: t("quotePage.requestTypes.productAvailability")
						}),
						/* @__PURE__ */ jsx("option", {
							value: "other",
							children: t("quotePage.requestTypes.other")
						})
					]
				})] })
			]
		})
	] });
}
// src/components/request-quote/TechnicalRequirements.tsx
var allowedExtensions = ["pdf"];
var MAX_FILE_SIZE = 5242880;
function TechnicalRequirements({ locale, values, attachment, onFieldChange, onAttachmentChange, onAttachmentValidationErrorChange }) {
	const { t } = useTranslation("common", { lng: locale === "en" ? "en" : "fa" });
	const fileInputRef = useRef(null);
	const [fileError, setFileError] = useState("");
	function handleFileChange(event) {
		const selectedFile = event.currentTarget.files?.[0];
		if (!selectedFile) return;
		const extension = selectedFile.name.split(".").pop()?.toLowerCase() ?? "";
		if (!allowedExtensions.includes(extension)) {
			setFileError(t("quotePage.invalidFileType"));
			onAttachmentValidationErrorChange(true);
			event.currentTarget.value = "";
			return;
		}
		if (selectedFile.size > MAX_FILE_SIZE) {
			setFileError(t("quotePage.fileTooLarge"));
			onAttachmentValidationErrorChange(true);
			event.currentTarget.value = "";
			return;
		}
		setFileError("");
		onAttachmentValidationErrorChange(false);
		onAttachmentChange(selectedFile);
	}
	function handleRemoveFile() {
		onAttachmentChange(null);
		onAttachmentValidationErrorChange(false);
		setFileError("");
		if (fileInputRef.current) fileInputRef.current.value = "";
	}
	function handleContinueWithoutAttachment() {
		onAttachmentChange(null);
		onAttachmentValidationErrorChange(false);
		setFileError("");
		if (fileInputRef.current) fileInputRef.current.value = "";
	}
	return /* @__PURE__ */ jsxs("fieldset", { children: [
		/* @__PURE__ */ jsx("legend", {
			className: "\r\n          text-lg font-bold\r\n          text-brand-navy\r\n          sm:text-xl\r\n        ",
			children: t("quotePage.technicalSection")
		}),
		/* @__PURE__ */ jsx("p", {
			className: "mt-2 text-sm leading-7 text-brand-graphite",
			children: t("quotePage.technicalSectionDescription")
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mt-6 space-y-7",
			children: [/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("label", {
					htmlFor: "quote-technical-requirements",
					className: "text-sm font-medium text-brand-navy",
					children: [t("quotePage.technicalRequirements"), /* @__PURE__ */ jsxs("span", {
						className: "ms-1 text-xs text-brand-graphite/60",
						children: [
							"(",
							t("quotePage.optional"),
							")"
						]
					})]
				}),
				/* @__PURE__ */ jsx("textarea", {
					id: "quote-technical-requirements",
					name: "technicalRequirements",
					rows: 6,
					maxLength: 3e3,
					dir: "auto",
					value: values.technicalRequirements,
					onChange: (event) => onFieldChange("technicalRequirements", event.target.value),
					placeholder: t("quotePage.technicalRequirementsPlaceholder"),
					className: "\r\n              mt-2 min-h-36 w-full\r\n              resize-y\r\n              rounded-lg\r\n              border border-brand-light-gray\r\n              bg-brand-off-white\r\n              px-4 py-3\r\n              text-sm leading-7\r\n              text-brand-graphite\r\n              outline-none\r\n              transition-colors\r\n              placeholder:text-brand-graphite/50\r\n              focus:border-brand-copper\r\n              focus:ring-2\r\n              focus:ring-brand-copper/10\r\n            "
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-xs text-brand-graphite/60",
					children: t("quotePage.technicalRequirementsHint")
				})
			] }), /* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h3", {
					className: "text-sm font-semibold text-brand-navy",
					children: [t("quotePage.attachmentTitle"), /* @__PURE__ */ jsxs("span", {
						className: "ms-1 text-xs font-normal text-brand-graphite/60",
						children: [
							"(",
							t("quotePage.optional"),
							")"
						]
					})]
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm leading-7 text-brand-graphite",
					children: t("quotePage.attachmentDescription")
				})] }),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ jsx("input", {
						ref: fileInputRef,
						id: "quote-attachment",
						name: "attachment",
						type: "file",
						accept: ".pdf,application/pdf",
						onChange: handleFileChange,
						className: "peer sr-only"
					}), /* @__PURE__ */ jsxs("label", {
						htmlFor: "quote-attachment",
						className: "\r\n                inline-flex min-h-11\r\n                cursor-pointer\r\n                items-center justify-center\r\n                gap-2 rounded-lg\r\n                border border-brand-copper\r\n                bg-white\r\n                px-5 py-3\r\n                text-sm font-semibold\r\n                text-brand-navy\r\n                transition-colors\r\n                hover:bg-brand-copper/5\r\n               peer-focus-visible:outline-2\r\npeer-focus-visible:outline-offset-4\r\npeer-focus-visible:outline-brand-copper\r\n              ",
						children: [/* @__PURE__ */ jsx(Paperclip, {
							size: 17,
							"aria-hidden": "true"
						}), t("quotePage.attachFile")]
					})]
				}),
				attachment && /* @__PURE__ */ jsxs("div", {
					className: "\r\n                mt-4 flex flex-wrap\r\n                items-center justify-between\r\n                gap-3 rounded-lg\r\n                border border-brand-light-gray\r\n                bg-brand-off-white\r\n                px-4 py-3\r\n              ",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [/* @__PURE__ */ jsx(Paperclip, {
							size: 17,
							className: "shrink-0 text-brand-copper",
							"aria-hidden": "true"
						}), /* @__PURE__ */ jsx("span", {
							className: "\r\n                    truncate text-sm\r\n                    text-brand-graphite\r\n                  ",
							children: attachment.name
						})]
					}), /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: handleRemoveFile,
						className: "\r\n                  inline-flex shrink-0\r\n                  items-center gap-1\r\n                  text-xs font-semibold\r\n                  text-red-600\r\n                  transition-colors\r\n                  hover:text-red-800\r\n                  focus-visible:outline-2\r\n                  focus-visible:outline-offset-2\r\n                ",
						children: [/* @__PURE__ */ jsx(X, {
							size: 15,
							"aria-hidden": "true"
						}), t("quotePage.removeAttachment")]
					})]
				}),
				fileError && /* @__PURE__ */ jsxs("div", {
					role: "alert",
					className: "mt-3 space-y-3",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-sm text-red-600",
						children: fileError
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: handleContinueWithoutAttachment,
						className: "\r\n        inline-flex min-h-10\r\n        items-center\r\n        rounded-lg\r\n        border border-brand-copper\r\n        px-4 py-2\r\n        text-xs font-semibold\r\n        text-brand-copper\r\n        transition-colors\r\n        hover:bg-brand-copper\r\n        hover:text-white\r\n        focus-visible:outline-2\r\n        focus-visible:outline-offset-2\r\n        focus-visible:outline-brand-copper\r\n      ",
						children: t("quotePage.continueWithoutAttachment")
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "\r\n              mt-3 text-xs\r\n              leading-6 text-brand-graphite/70\r\n            ",
					children: t("quotePage.attachmentSizeLimit")
				})
			] })]
		})
	] });
}
// src/features/quote/repositories/api-quote-request.repository.ts
var API_BASE_URL = "http://localhost:4000";
var ApiQuoteRequestRepository = class {
	async create(input) {
		const formData = new FormData();
		formData.append("firstName", input.firstName);
		formData.append("lastName", input.lastName);
		formData.append("email", input.email);
		formData.append("productSlug", input.productSlug);
		formData.append("requestType", input.requestType);
		formData.append("locale", input.locale);
		if (input.phone) formData.append("phone", input.phone);
		if (input.companyName) formData.append("companyName", input.companyName);
		if (input.country) formData.append("country", input.country);
		if (input.jobTitle) formData.append("jobTitle", input.jobTitle);
		if (input.quantity !== null) formData.append("quantity", String(input.quantity));
		if (input.technicalRequirements) formData.append("technicalRequirements", input.technicalRequirements);
		if (input.attachment) formData.append("attachment", input.attachment);
		const response = await fetch(`${API_BASE_URL}/api/quote-requests`, {
			method: "POST",
			body: formData
		});
		if (!response.ok) throw new Error(`Failed to submit quote request (${response.status}).`);
		return (await response.json()).data;
	}
};
// src/features/quote/repositories/quote-request-repository.factory.ts
var dataMode = "api";
function createQuoteRequestRepository() {
	switch (dataMode) {
		case "api": return new ApiQuoteRequestRepository();
	}
}
var quoteRequestRepository$1 = createQuoteRequestRepository();
function getQuoteRequestRepository() {
	return quoteRequestRepository$1;
}
function isDemoQuoteRequestMode() {
	return false;
}
// src/features/quote/validation.ts
function validateQuoteForm(data) {
	const errors = [];
	if (!data.firstName.trim()) errors.push("firstNameRequired");
	if (!data.lastName.trim()) errors.push("lastNameRequired");
	if (!data.email.trim()) errors.push("emailRequired");
	else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.push("emailInvalid");
	if (!data.productSlug) errors.push("productRequired");
	if (!data.requestType) errors.push("requestTypeRequired");
	if (data.quantity.trim()) {
		const quantity = Number(data.quantity);
		if (!Number.isSafeInteger(quantity) || quantity < 1) errors.push("quantityInvalid");
	}
	return errors;
}
// src/components/request-quote/QuoteForm.tsx
var validationFieldIds = {
	firstNameRequired: "quote-first-name",
	lastNameRequired: "quote-last-name",
	emailRequired: "quote-email",
	emailInvalid: "quote-email",
	productRequired: "quote-product",
	requestTypeRequired: "quote-request-type",
	quantityInvalid: "quote-quantity"
};
var initialFormData = {
	firstName: "",
	lastName: "",
	email: "",
	phone: "",
	companyName: "",
	country: "",
	jobTitle: "",
	productSlug: "",
	quantity: "",
	requestType: "",
	technicalRequirements: "",
	attachment: null
};
var quoteRequestRepository = getQuoteRequestRepository();
function QuoteForm({ locale }) {
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const { products } = useProducts(featuredProducts);
	const [searchParams] = useSearchParams();
	const requestedProduct = searchParams.get("product") ?? "";
	const validProductSlug = products.some((product) => product.slug === requestedProduct) ? requestedProduct : "";
	const [toast, setToast] = useState(null);
	const [submissionResult, setSubmissionResult] = useState(null);
	const [copyStatus, setCopyStatus] = useState(null);
	const [formData, setFormData] = useState(() => ({
		...initialFormData,
		productSlug: validProductSlug
	}));
	const [validationErrors, setValidationErrors] = useState([]);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [hasAttachmentValidationError, setHasAttachmentValidationError] = useState(false);
	useEffect(() => {
		if (!toast) return;
		const timeoutId = window.setTimeout(() => {
			setToast(null);
		}, 5500);
		return () => {
			window.clearTimeout(timeoutId);
		};
	}, [toast]);
	useEffect(() => {
		if (copyStatus === "copied") {
			const timeoutId = window.setTimeout(() => {
				setCopyStatus("fading");
			}, 2500);
			return () => {
				window.clearTimeout(timeoutId);
			};
		}
		if (copyStatus === "fading") {
			const timeoutId = window.setTimeout(() => {
				setCopyStatus(null);
			}, 500);
			return () => {
				window.clearTimeout(timeoutId);
			};
		}
	}, [copyStatus]);
	const handleFieldChange = (field, value) => {
		setFormData((previousData) => ({
			...previousData,
			[field]: value
		}));
		setValidationErrors([]);
		setToast(null);
	};
	const handleAttachmentChange = (file) => {
		setFormData((previousData) => ({
			...previousData,
			attachment: file
		}));
		setValidationErrors([]);
		setToast(null);
	};
	const handleCopyReferenceCode = async () => {
		if (!submissionResult) return;
		try {
			await navigator.clipboard.writeText(submissionResult.referenceCode);
			setCopyStatus("copied");
		} catch {
			setCopyStatus("error");
		}
	};
	const handleNewRequest = () => {
		setSubmissionResult(null);
		setCopyStatus(null);
		setFormData({
			...initialFormData,
			productSlug: validProductSlug
		});
		setHasAttachmentValidationError(false);
		setValidationErrors([]);
		setToast(null);
	};
	const handleSubmit = async (event) => {
		event.preventDefault();
		if (isSubmitting) return;
		const errors = validateQuoteForm(formData);
		setValidationErrors(errors);
		if (errors.length > 0) {
			setToast({
				type: "error",
				title: t("quotePage.validationErrorToastTitle"),
				message: t("quotePage.validationErrorToast")
			});
			return;
		}
		if (!formData.requestType) return;
		if (hasAttachmentValidationError) {
			document.getElementById("quote-attachment")?.focus();
			return;
		}
		setIsSubmitting(true);
		try {
			const input = {
				firstName: formData.firstName.trim(),
				lastName: formData.lastName.trim(),
				email: formData.email.trim(),
				phone: formData.phone.trim() || null,
				companyName: formData.companyName.trim() || null,
				country: formData.country.trim() || null,
				jobTitle: formData.jobTitle.trim() || null,
				productSlug: formData.productSlug,
				quantity: formData.quantity.trim() ? Number(formData.quantity) : null,
				requestType: formData.requestType,
				technicalRequirements: formData.technicalRequirements.trim() || null,
				locale: currentLocale,
				attachment: formData.attachment
			};
			const result = await quoteRequestRepository.create(input);
			setSubmissionResult(result);
			const successMessageKey = isDemoQuoteRequestMode() ? "quotePage.demoSubmissionSuccess" : "quotePage.submissionSuccess";
			setToast({
				type: "success",
				title: t("quotePage.submissionSuccessTitle"),
				message: t(successMessageKey, { referenceCode: result.referenceCode })
			});
		} catch {
			setToast({
				type: "error",
				title: t("quotePage.submissionErrorTitle"),
				message: t("quotePage.submissionError")
			});
		} finally {
			setIsSubmitting(false);
		}
	};
	const handleValidationErrorClick = (error) => {
		const fieldId = validationFieldIds[error];
		document.getElementById(fieldId)?.focus();
	};
	return /* @__PURE__ */ jsxs("section", {
		"aria-labelledby": submissionResult ? "quote-confirmation-title" : "quote-form-title",
		className: "\r\n        bg-brand-off-white\r\n        py-12 sm:py-16 lg:py-20\r\n      ",
		children: [toast && /* @__PURE__ */ jsx(StatusToast, {
			type: toast.type,
			title: toast.title,
			message: toast.message,
			closeLabel: t("quotePage.dismissNotification"),
			onClose: () => setToast(null)
		}), /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-4xl px-6 sm:px-8",
			children: submissionResult ? /* @__PURE__ */ jsx("section", {
				"aria-labelledby": "quote-confirmation-title",
				role: "status",
				"aria-live": "polite",
				className: "\r\n      rounded-2xl\r\n      border border-brand-light-gray\r\n      bg-white\r\n      p-6\r\n      shadow-sm\r\n      sm:p-8 lg:p-10\r\n    ",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-2xl text-center",
					children: [
						/* @__PURE__ */ jsx("div", {
							"aria-hidden": "true",
							className: "\r\n          mx-auto flex size-16\r\n          items-center justify-center\r\n          rounded-full\r\n          bg-green-50\r\n          text-3xl font-bold\r\n          text-green-600\r\n        ",
							children: "✓"
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "quote-confirmation-title",
							className: "\r\n          mt-6 text-2xl font-bold\r\n          text-brand-navy\r\n          sm:text-3xl\r\n        ",
							children: t(isDemoQuoteRequestMode() ? "quotePage.confirmation.demoTitle" : "quotePage.confirmation.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 text-sm leading-7 text-brand-graphite",
							children: t(isDemoQuoteRequestMode() ? "quotePage.confirmation.demoDescription" : "quotePage.confirmation.description")
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "\r\n          mt-8 rounded-xl\r\n          border border-brand-light-gray\r\n          bg-brand-off-white\r\n          p-5 sm:p-6\r\n        ",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: "text-sm font-medium text-brand-graphite",
									children: t("quotePage.confirmation.referenceCodeLabel")
								}),
								/* @__PURE__ */ jsx("code", {
									className: "\r\n            mt-3 block\r\n            break-all\r\n            text-xl font-bold\r\n            tracking-wide\r\n            text-brand-navy\r\n            sm:text-2xl\r\n          ",
									children: submissionResult.referenceCode
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-5 flex flex-wrap items-center justify-center gap-3",
									children: [/* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: handleCopyReferenceCode,
										className: "\r\n      inline-flex min-h-11\r\n      items-center justify-center\r\n      rounded-lg\r\n      border border-brand-copper\r\n      px-5 py-2\r\n      text-sm font-semibold\r\n      text-brand-copper\r\n      transition-colors\r\n      hover:bg-brand-copper\r\n      hover:text-white\r\n      focus-visible:outline-2\r\n      focus-visible:outline-offset-4\r\n      focus-visible:outline-brand-copper\r\n    ",
										children: t("quotePage.confirmation.copyButton")
									}), (copyStatus === "copied" || copyStatus === "fading") && /* @__PURE__ */ jsxs("div", {
										role: "status",
										className: `
        inline-flex items-center gap-2
        text-sm font-medium
        text-green-600
        transition-opacity duration-500
        ${copyStatus === "copied" ? "opacity-100" : "opacity-0"}
      `,
										children: [/* @__PURE__ */ jsx("svg", {
											"aria-hidden": "true",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.5",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											className: "size-5 shrink-0",
											children: /* @__PURE__ */ jsx("path", { d: "M5 12.5 9.2 16.5 19 7" })
										}), /* @__PURE__ */ jsx("span", { children: t("quotePage.confirmation.copiedMessage") })]
									})]
								}),
								copyStatus === "error" && /* @__PURE__ */ jsx("p", {
									role: "alert",
									className: "mt-3 text-sm text-red-600",
									children: t("quotePage.confirmation.copyErrorMessage")
								})
							]
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: handleNewRequest,
							className: "\r\n          mt-8 inline-flex\r\n          min-h-12 items-center justify-center\r\n          rounded-lg\r\n          bg-brand-copper\r\n          px-7 py-3\r\n          text-sm font-semibold\r\n          text-white\r\n          transition-colors\r\n          hover:bg-brand-navy\r\n          focus-visible:outline-2\r\n          focus-visible:outline-offset-4\r\n          focus-visible:outline-brand-copper\r\n        ",
							children: t("quotePage.confirmation.newRequestButton")
						})
					]
				})
			}) : /* @__PURE__ */ jsxs("form", {
				noValidate: true,
				onSubmit: handleSubmit,
				className: "\r\n      rounded-2xl\r\n      border border-brand-light-gray\r\n      bg-white\r\n      p-6\r\n      shadow-sm\r\n      sm:p-8 lg:p-10\r\n    ",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("h2", {
							id: "quote-form-title",
							className: "\r\n                text-2xl font-bold\r\n                text-brand-navy\r\n                sm:text-3xl\r\n              ",
							children: t("quotePage.formTitle")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3 text-sm leading-7 text-brand-graphite",
							children: t("quotePage.formDescription")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3 text-xs text-brand-graphite/70",
							children: t("quotePage.requiredNote")
						})
					] }),
					validationErrors.length > 0 && /* @__PURE__ */ jsxs("div", {
						role: "alert",
						className: "\r\n      mt-6 rounded-lg\r\n      border border-red-200\r\n      bg-red-50\r\n      p-4\r\n    ",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-sm font-semibold text-red-700",
							children: t("quotePage.validationErrorTitle")
						}), /* @__PURE__ */ jsx("ul", {
							className: "\r\n        mt-3 list-inside\r\n        list-disc space-y-2\r\n        text-sm leading-6\r\n        text-red-600\r\n      ",
							children: validationErrors.map((error) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => handleValidationErrorClick(error),
								className: "\r\n        cursor-pointer\r\n        text-start\r\n        underline decoration-red-300\r\n        underline-offset-2\r\n        transition-colors\r\n        hover:text-red-800\r\n        focus-visible:outline-2\r\n        focus-visible:outline-offset-2\r\n        focus-visible:outline-red-600\r\n      ",
								children: t(`quotePage.validation.${error}`)
							}) }, error))
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-10 space-y-10",
						children: [
							/* @__PURE__ */ jsx(ContactInformation, {
								locale: currentLocale,
								values: {
									firstName: formData.firstName,
									lastName: formData.lastName,
									email: formData.email,
									phone: formData.phone
								},
								onFieldChange: handleFieldChange
							}),
							/* @__PURE__ */ jsx("div", { className: "border-t border-brand-light-gray" }),
							/* @__PURE__ */ jsx(CompanyInformation, {
								locale: currentLocale,
								values: {
									companyName: formData.companyName,
									country: formData.country,
									jobTitle: formData.jobTitle
								},
								onFieldChange: handleFieldChange
							}),
							/* @__PURE__ */ jsx("div", { className: "border-t border-brand-light-gray" }),
							/* @__PURE__ */ jsx(ProductRequirements, {
								locale: currentLocale,
								products,
								values: {
									productSlug: formData.productSlug,
									quantity: formData.quantity,
									requestType: formData.requestType
								},
								onFieldChange: handleFieldChange
							}),
							/* @__PURE__ */ jsx("div", { className: "border-t border-brand-light-gray" }),
							/* @__PURE__ */ jsx(TechnicalRequirements, {
								locale: currentLocale,
								values: { technicalRequirements: formData.technicalRequirements },
								attachment: formData.attachment,
								onFieldChange: handleFieldChange,
								onAttachmentChange: handleAttachmentChange,
								onAttachmentValidationErrorChange: setHasAttachmentValidationError
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "\r\n    mt-10 flex justify-end\r\n    border-t border-brand-light-gray\r\n    pt-7\r\n  ",
						children: /* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: isSubmitting,
							className: "\r\n    inline-flex min-h-12\r\n    w-full sm:w-auto\r\n    items-center justify-center\r\n    rounded-lg\r\n    bg-brand-copper\r\n    px-7 py-3\r\n    text-sm font-semibold\r\n    text-white\r\n    transition-colors\r\n    hover:bg-brand-navy\r\n    disabled:cursor-not-allowed\r\n    disabled:opacity-60\r\n    focus-visible:outline-2\r\n    focus-visible:outline-offset-4\r\n    focus-visible:outline-brand-copper\r\n  ",
							children: isSubmitting ? t("quotePage.submittingButton") : t("quotePage.submitButton")
						})
					})
				]
			})
		})]
	});
}
// src/pages/request-quote.tsx
var request_quote_exports = /* @__PURE__ */ __exportAll({ default: () => request_quote_default });
var request_quote_default = UNSAFE_withComponentProps(function RequestQuotePage() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const quoteTitle = t("quotePage.title");
	const quoteDescription = t("quotePage.description");
	const seoTitle = currentLocale === "en" ? `${quoteTitle} | Arta Engineering` : `${quoteTitle} | آرتا انجینیرینگ`;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageMetadata, {
		title: seoTitle,
		description: quoteDescription,
		locale: currentLocale
	}), /* @__PURE__ */ jsxs("main", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		children: [/* @__PURE__ */ jsx(QuoteHero, {
			eyebrow: t("quotePage.eyebrow"),
			title: quoteTitle,
			description: quoteDescription
		}), /* @__PURE__ */ jsx(QuoteForm, { locale: currentLocale })]
	})] });
});
// src/components/contact-inquiries/TrackInquiryHero.tsx
function TrackInquiryHero() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	return /* @__PURE__ */ jsxs("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "tracking-hero-title",
		className: "\r\n        relative isolate\r\n        overflow-hidden\r\n        bg-brand-navy\r\n        pt-32 pb-16\r\n        text-white\r\n        sm:pt-36 sm:pb-20\r\n        lg:pt-40 lg:pb-24\r\n      ",
		children: [
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute -end-24 -top-32\r\n          size-80\r\n          rounded-full\r\n          border border-white/10\r\n          sm:size-96\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "\r\n          pointer-events-none\r\n          absolute -end-12 -top-20\r\n          size-56\r\n          rounded-full\r\n          border border-brand-copper/20\r\n          sm:size-72\r\n        "
			}),
			/* @__PURE__ */ jsx("div", {
				className: "\r\n          relative z-10\r\n          mx-auto w-full max-w-7xl\r\n          px-6 sm:px-8\r\n        ",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-4xl text-start",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: "h-px w-10 shrink-0 bg-brand-copper"
							}), /* @__PURE__ */ jsx("p", {
								className: "\r\n                text-xs font-semibold\r\n                tracking-widest\r\n                text-brand-copper\r\n                sm:text-sm\r\n              ",
								children: t("trackingPage.hero.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h1", {
							id: "tracking-hero-title",
							className: "\r\n              mt-6 max-w-4xl\r\n              text-3xl font-bold\r\n              leading-[1.5]\r\n              text-white\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
							children: t("trackingPage.hero.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-5 max-w-3xl\r\n              text-base leading-8\r\n              text-slate-300\r\n              sm:text-lg sm:leading-9\r\n            ",
							children: t("trackingPage.hero.description")
						})
					]
				})
			})
		]
	});
}
// src/components/contact-inquiries/InquiryTrackingResult.tsx
var statusStyles = {
	RECEIVED: "bg-blue-50 text-blue-700",
	UNDER_REVIEW: "bg-amber-50 text-amber-700",
	REPLIED: "bg-green-50 text-green-700",
	CLOSED: "bg-slate-100 text-slate-700"
};
function InquiryTrackingResult({ locale, result }) {
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const dateFormatter = new Intl.DateTimeFormat(currentLocale === "fa" ? "fa-IR" : "en-US", {
		dateStyle: "medium",
		timeStyle: "short"
	});
	const formatDate = (date) => dateFormatter.format(new Date(date));
	return /* @__PURE__ */ jsxs("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "inquiry-result-title",
		className: "\r\n        rounded-2xl\r\n        border border-brand-light-gray\r\n        bg-white\r\n        p-6\r\n        shadow-sm\r\n        sm:p-8\r\n      ",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ jsx("div", {
					className: "\r\n            grid size-12 shrink-0\r\n            place-items-center\r\n            rounded-xl\r\n            bg-brand-navy\r\n            text-brand-copper\r\n          ",
					children: /* @__PURE__ */ jsx(FileCheck2, {
						size: 23,
						"aria-hidden": "true"
					})
				}), /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("h2", {
					id: "inquiry-result-title",
					className: "\r\n              text-xl font-bold\r\n              text-brand-navy\r\n              sm:text-2xl\r\n            ",
					children: t("trackingPage.result.title")
				}) })]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "\r\n          mt-7 rounded-xl\r\n          border border-brand-light-gray\r\n          bg-brand-off-white\r\n          p-5\r\n        ",
				children: [/* @__PURE__ */ jsx("p", {
					className: "text-xs font-medium text-brand-graphite",
					children: t("trackingPage.result.trackingCode")
				}), /* @__PURE__ */ jsx("code", {
					dir: "ltr",
					className: "\r\n            mt-2 block\r\n            break-all\r\n            text-base font-bold\r\n            tracking-wide\r\n            text-brand-navy\r\n            sm:text-lg\r\n          ",
					children: result.trackingCode
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-7",
				children: [/* @__PURE__ */ jsx("p", {
					className: "text-sm font-medium text-brand-graphite",
					children: t("trackingPage.result.currentStatus")
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-3",
					children: /* @__PURE__ */ jsx("span", {
						className: `
              inline-flex items-center
              rounded-full
              px-4 py-2
              text-sm font-semibold
              ${statusStyles[result.status]}
            `,
						children: t(`trackingPage.statuses.${result.status}`)
					})
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "\r\n          mt-7 grid grid-cols-1\r\n          gap-4\r\n          sm:grid-cols-2\r\n        ",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "\r\n            flex items-start gap-3\r\n            rounded-xl\r\n            border border-brand-light-gray\r\n            p-4\r\n          ",
					children: [/* @__PURE__ */ jsx(CalendarDays, {
						size: 20,
						className: "mt-0.5 shrink-0 text-brand-copper",
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsxs("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs text-brand-graphite",
							children: t("trackingPage.result.createdAt")
						}), /* @__PURE__ */ jsx("time", {
							dateTime: result.createdAt,
							className: "mt-2 block text-sm font-semibold text-brand-navy",
							children: formatDate(result.createdAt)
						})]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "\r\n            flex items-start gap-3\r\n            rounded-xl\r\n            border border-brand-light-gray\r\n            p-4\r\n          ",
					children: [/* @__PURE__ */ jsx(Clock3, {
						size: 20,
						className: "mt-0.5 shrink-0 text-brand-copper",
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsxs("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs text-brand-graphite",
							children: t("trackingPage.result.updatedAt")
						}), /* @__PURE__ */ jsx("time", {
							dateTime: result.updatedAt,
							className: "mt-2 block text-sm font-semibold text-brand-navy",
							children: formatDate(result.updatedAt)
						})]
					})]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-9",
				children: [/* @__PURE__ */ jsx("h3", {
					className: "text-lg font-bold text-brand-navy",
					children: t("trackingPage.result.history")
				}), /* @__PURE__ */ jsx("ol", {
					className: "\r\n            mt-5 space-y-6\r\n            border-s-2 border-brand-light-gray\r\n            ps-6\r\n          ",
					children: result.statusHistory.map((event, index) => {
						const isCurrentStatus = index === result.statusHistory.length - 1;
						return /* @__PURE__ */ jsxs("li", {
							className: "relative",
							children: [/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								className: `
                    absolute -start-[31px]
                    top-1.5
                    size-3 rounded-full
                    border-2 border-white
                    ring-2
                    ${isCurrentStatus ? "bg-brand-copper ring-brand-copper/20" : "bg-brand-light-gray ring-brand-light-gray/30"}
                  `
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
								children: [/* @__PURE__ */ jsx("p", {
									className: `
                      text-sm font-semibold
                      ${isCurrentStatus ? "text-brand-navy" : "text-brand-graphite"}
                    `,
									children: t(`trackingPage.statuses.${event.status}`)
								}), /* @__PURE__ */ jsx("time", {
									dateTime: event.createdAt,
									className: "text-xs text-brand-graphite/70",
									children: formatDate(event.createdAt)
								})]
							})]
						}, `${event.status}-${event.createdAt}`);
					})
				})]
			})
		]
	});
}
// src/components/contact-inquiries/TrackInquiryForm.tsx
function TrackInquiryForm() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const [trackingCode, setTrackingCode] = useState("");
	const [email, setEmail] = useState("");
	const [result, setResult] = useState(null);
	const [error, setError] = useState(null);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [toast, setToast] = useState(null);
	useEffect(() => {
		if (!toast) return;
		const timeoutId = window.setTimeout(() => {
			setToast(null);
		}, 5500);
		return () => {
			window.clearTimeout(timeoutId);
		};
	}, [toast]);
	const handleSubmit = async (event) => {
		event.preventDefault();
		if (isSubmitting) return;
		setError(null);
		setResult(null);
		setToast(null);
		setIsSubmitting(true);
		try {
			const operation = await getContactInquiryRepository().track({
				trackingCode,
				email
			});
			if (operation.mode === "demo") {
				setToast({
					type: "info",
					title: t("trackingPage.demo.title"),
					message: t("trackingPage.demo.message")
				});
				return;
			}
			setResult(operation.data);
		} catch (error) {
			if (error instanceof ContactInquiryApiError) {
				if (error.status === 404 && error.code === "CONTACT_INQUIRY_NOT_FOUND") setError("notFound");
				else if (error.status === 429) setError("rateLimited");
				else setError("generic");
			} else setError("generic");
		} finally {
			setIsSubmitting(false);
		}
	};
	const handleTrackingCodeChange = (value) => {
		setTrackingCode(value.toUpperCase());
		setError(null);
		setResult(null);
	};
	const handleEmailChange = (value) => {
		setEmail(value);
		setError(null);
		setResult(null);
	};
	return /* @__PURE__ */ jsxs("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "tracking-form-title",
		className: "\r\n      bg-brand-off-white\r\n      py-20\r\n      sm:py-24\r\n      lg:py-28\r\n    ",
		children: [toast && /* @__PURE__ */ jsx(StatusToast, {
			type: toast.type,
			title: toast.title,
			message: toast.message,
			closeLabel: t("trackingPage.demo.close"),
			onClose: () => setToast(null)
		}), /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-3xl px-6 sm:px-8",
			children: [/* @__PURE__ */ jsxs("form", {
				onSubmit: handleSubmit,
				className: "\r\n            rounded-2xl\r\n            border border-brand-light-gray\r\n            bg-white\r\n            p-6\r\n            shadow-sm\r\n            sm:p-8 lg:p-10\r\n          ",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
						id: "tracking-form-title",
						className: "\r\n                text-2xl font-bold\r\n                text-brand-navy\r\n                sm:text-3xl\r\n              ",
						children: t("trackingPage.form.title")
					}), /* @__PURE__ */ jsx("p", {
						className: "\r\n              mt-3\r\n              text-sm leading-7\r\n              text-brand-graphite\r\n            ",
						children: t("trackingPage.form.description")
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 space-y-6",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "inquiry-tracking-code",
							className: "\r\n                  text-sm font-semibold\r\n                  text-brand-navy\r\n                ",
							children: t("trackingPage.form.trackingCode")
						}), /* @__PURE__ */ jsx("input", {
							id: "inquiry-tracking-code",
							name: "trackingCode",
							type: "text",
							dir: "ltr",
							required: true,
							maxLength: 32,
							pattern: "ART-CI-[0-9]{4}-[A-Fa-f0-9]{20}",
							autoComplete: "off",
							spellCheck: false,
							value: trackingCode,
							onChange: (event) => handleTrackingCodeChange(event.target.value),
							placeholder: t("trackingPage.form.trackingCodePlaceholder"),
							className: "\r\n                  mt-2 min-h-12 w-full\r\n                  rounded-lg\r\n                  border border-brand-light-gray\r\n                  bg-brand-off-white\r\n                  px-4 py-3\r\n                  text-sm\r\n                  text-brand-graphite\r\n                  outline-none\r\n                  transition-colors\r\n                  placeholder:text-brand-graphite/50\r\n                  focus:border-brand-copper\r\n                  focus:ring-2\r\n                  focus:ring-brand-copper/10\r\n                "
						})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "inquiry-tracking-email",
							className: "\r\n                  text-sm font-semibold\r\n                  text-brand-navy\r\n                ",
							children: t("trackingPage.form.email")
						}), /* @__PURE__ */ jsx("input", {
							id: "inquiry-tracking-email",
							name: "email",
							type: "email",
							dir: "ltr",
							required: true,
							maxLength: 254,
							autoComplete: "email",
							value: email,
							onChange: (event) => handleEmailChange(event.target.value),
							placeholder: t("trackingPage.form.emailPlaceholder"),
							className: "\r\n                  mt-2 min-h-12 w-full\r\n                  rounded-lg\r\n                  border border-brand-light-gray\r\n                  bg-brand-off-white\r\n                  px-4 py-3\r\n                  text-sm\r\n                  text-brand-graphite\r\n                  outline-none\r\n                  transition-colors\r\n                  placeholder:text-brand-graphite/50\r\n                  focus:border-brand-copper\r\n                  focus:ring-2\r\n                  focus:ring-brand-copper/10\r\n                "
						})] })]
					}),
					error && /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "\r\n                mt-6 rounded-lg\r\n                border border-red-200\r\n                bg-red-50\r\n                p-4\r\n                text-sm leading-7\r\n                text-red-700\r\n              ",
						children: t(`trackingPage.errors.${error}`)
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-8",
						children: /* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: isSubmitting,
							className: "\r\n                inline-flex min-h-12\r\n                w-full\r\n                items-center justify-center\r\n                gap-3\r\n                rounded-lg\r\n                bg-brand-copper\r\n                px-7 py-3\r\n                text-sm font-semibold\r\n                text-white\r\n                transition-colors duration-300\r\n                hover:bg-brand-navy\r\n                disabled:cursor-not-allowed\r\n                disabled:opacity-60\r\n                focus-visible:outline-2\r\n                focus-visible:outline-offset-4\r\n                focus-visible:outline-brand-copper\r\n                motion-reduce:transition-none\r\n              ",
							children: isSubmitting ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(LoaderCircle, {
								size: 18,
								className: "animate-spin",
								"aria-hidden": "true"
							}), t("trackingPage.form.submitting")] }) : /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(Search, {
								size: 18,
								"aria-hidden": "true"
							}), t("trackingPage.form.submit")] })
						})
					})
				]
			}), result && /* @__PURE__ */ jsx("div", {
				className: "mt-8",
				children: /* @__PURE__ */ jsx(InquiryTrackingResult, {
					locale: currentLocale,
					result
				})
			})]
		})]
	});
}
// src/pages/track-inquiry.tsx
var track_inquiry_exports = /* @__PURE__ */ __exportAll({ default: () => track_inquiry_default });
var track_inquiry_default = UNSAFE_withComponentProps(function TrackInquiryPage() {
	return /* @__PURE__ */ jsxs("main", { children: [/* @__PURE__ */ jsx(TrackInquiryHero, {}), /* @__PURE__ */ jsx(TrackInquiryForm, {})] });
});
// src/components/contact-inquiries/AdminContactInquiryAction.tsx
function getAdminActionErrorKey(error) {
	if (error instanceof ContactInquiryApiError) {
		if (error.status === 429 || error.code === "RATE_LIMIT_EXCEEDED") return "rateLimited";
		if (error.code === "ADMIN_ACTION_ALREADY_USED") return "alreadyUsed";
		if (error.code === "INVALID_STATUS_TRANSITION") return "invalidTransition";
		if (error.status === 404 || error.code === "ADMIN_ACTION_INVALID") return "invalidLink";
	}
	return "generic";
}
function AdminContactInquiryAction() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const [adminActionParams] = useState(() => {
		const currentUrl = new URL(window.location.href);
		const fragmentParams = new URLSearchParams(currentUrl.hash.slice(1));
		return {
			trackingCode: fragmentParams.get("trackingCode") ?? currentUrl.searchParams.get("trackingCode") ?? "",
			token: fragmentParams.get("token") ?? currentUrl.searchParams.get("token") ?? ""
		};
	});
	const { trackingCode, token } = adminActionParams;
	useEffect(() => {
		const currentUrl = new URL(window.location.href);
		const fragmentParams = new URLSearchParams(currentUrl.hash.slice(1));
		if (!(fragmentParams.has("trackingCode") || fragmentParams.has("token") || currentUrl.searchParams.has("trackingCode") || currentUrl.searchParams.has("token"))) return;
		currentUrl.hash = "";
		currentUrl.searchParams.delete("trackingCode");
		currentUrl.searchParams.delete("token");
		window.history.replaceState(window.history.state, "", `${currentUrl.pathname}${currentUrl.search}`);
	}, []);
	const [preview, setPreview] = useState(null);
	const [selectedStatus, setSelectedStatus] = useState("");
	const [updatedStatus, setUpdatedStatus] = useState(null);
	const [error, setError] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isUpdating, setIsUpdating] = useState(false);
	const [isConfirming, setIsConfirming] = useState(false);
	const [isDemoUnavailable, setIsDemoUnavailable] = useState(false);
	const [toast, setToast] = useState(null);
	useEffect(() => {
		let isActive = true;
		setIsLoading(true);
		setError(null);
		setPreview(null);
		setUpdatedStatus(null);
		setIsConfirming(false);
		setIsDemoUnavailable(false);
		if (!trackingCode || !token) {
			setError("invalidLink");
			setIsLoading(false);
			return () => {
				isActive = false;
			};
		}
		const loadPreview = async () => {
			try {
				const operation = await getContactInquiryRepository().previewAdminAction({
					trackingCode,
					token
				});
				if (!isActive) return;
				if (operation.mode === "demo") {
					setIsDemoUnavailable(true);
					setToast({
						type: "info",
						title: t("adminActionPage.demo.title"),
						message: t("adminActionPage.demo.message")
					});
					return;
				}
				setPreview(operation.data);
				setSelectedStatus(operation.data.allowedStatuses[0] ?? "");
			} catch (error) {
				if (!isActive) return;
				setError(getAdminActionErrorKey(error));
			} finally {
				if (isActive) setIsLoading(false);
			}
		};
		loadPreview();
		return () => {
			isActive = false;
		};
	}, [
		trackingCode,
		token,
		t
	]);
	useEffect(() => {
		if (!toast) return;
		const timeoutId = window.setTimeout(() => {
			setToast(null);
		}, 5500);
		return () => {
			window.clearTimeout(timeoutId);
		};
	}, [toast]);
	const handleSubmit = (event) => {
		event.preventDefault();
		if (!selectedStatus || isUpdating) return;
		setError(null);
		setIsConfirming(true);
	};
	const handleConfirmUpdate = async () => {
		if (!selectedStatus || isUpdating) return;
		setError(null);
		setIsUpdating(true);
		try {
			const operation = await getContactInquiryRepository().updateStatusFromAdminAction({
				trackingCode,
				token,
				status: selectedStatus
			});
			if (operation.mode === "demo") {
				setIsDemoUnavailable(true);
				setIsConfirming(false);
				setToast({
					type: "info",
					title: t("adminActionPage.demo.title"),
					message: t("adminActionPage.demo.message")
				});
				return;
			}
			setPreview((current) => current ? {
				...current,
				currentStatus: operation.data.status,
				allowedStatuses: []
			} : current);
			setUpdatedStatus(operation.data.status);
			setIsConfirming(false);
		} catch (error) {
			const errorKey = getAdminActionErrorKey(error);
			setError(errorKey);
			setIsConfirming(false);
			if (errorKey === "invalidLink" || errorKey === "alreadyUsed") setPreview(null);
		} finally {
			setIsUpdating(false);
		}
	};
	const handleStatusChange = (value) => {
		setSelectedStatus(value);
		setError(null);
		setIsConfirming(false);
	};
	const handleCancelConfirmation = () => {
		setIsConfirming(false);
	};
	return /* @__PURE__ */ jsxs("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "admin-action-title",
		className: "\r\n        bg-brand-off-white\r\n        py-20\r\n        sm:py-24\r\n        lg:py-28\r\n      ",
		children: [toast && /* @__PURE__ */ jsx(StatusToast, {
			type: toast.type,
			title: toast.title,
			message: toast.message,
			closeLabel: t("adminActionPage.demo.close"),
			onClose: () => setToast(null)
		}), /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-3xl px-6 sm:px-8",
			children: /* @__PURE__ */ jsxs("div", {
				className: "\r\n            rounded-2xl\r\n            border border-brand-light-gray\r\n            bg-white\r\n            p-6\r\n            shadow-sm\r\n            sm:p-8\r\n            lg:p-10\r\n          ",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-start gap-4",
						children: [/* @__PURE__ */ jsx("div", {
							className: "\r\n                flex size-12 shrink-0 items-center justify-center\r\n                rounded-xl\r\n                bg-brand-copper/10\r\n                text-brand-copper\r\n              ",
							children: /* @__PURE__ */ jsx(ShieldCheck, {
								size: 25,
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
							id: "admin-action-title",
							className: "\r\n                  text-2xl font-bold\r\n                  text-brand-navy\r\n                  sm:text-3xl\r\n                ",
							children: t("adminActionPage.title")
						}), /* @__PURE__ */ jsx("p", {
							className: "\r\n                  mt-3\r\n                  text-sm leading-7\r\n                  text-brand-graphite\r\n                ",
							children: t("adminActionPage.description")
						})] })]
					}),
					isLoading && /* @__PURE__ */ jsxs("div", {
						className: "\r\n                flex min-h-48\r\n                flex-col items-center justify-center\r\n                gap-4\r\n              ",
						role: "status",
						"aria-live": "polite",
						children: [/* @__PURE__ */ jsx(LoaderCircle, {
							size: 32,
							className: "animate-spin text-brand-copper",
							"aria-hidden": "true"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm text-brand-graphite",
							children: t("adminActionPage.loading")
						})]
					}),
					!isLoading && error && /* @__PURE__ */ jsx("div", {
						role: "alert",
						className: "\r\n                mt-8 rounded-xl\r\n                border border-red-200\r\n                bg-red-50\r\n                p-5\r\n                text-sm leading-7\r\n                text-red-700\r\n              ",
						children: t(`adminActionPage.errors.${error}`)
					}),
					!isLoading && isDemoUnavailable && /* @__PURE__ */ jsx("div", {
						className: "\r\n                mt-8 rounded-xl\r\n                border border-brand-light-gray\r\n                bg-brand-off-white\r\n                p-5\r\n              ",
						children: /* @__PURE__ */ jsx("p", {
							className: "text-sm leading-7 text-brand-graphite",
							children: t("adminActionPage.demo.message")
						})
					}),
					!isLoading && preview && /* @__PURE__ */ jsxs("div", {
						className: "mt-8 space-y-8",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "\r\n                  rounded-xl\r\n                  border border-brand-light-gray\r\n                  p-5\r\n                  sm:p-6\r\n                ",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "\r\n                    text-lg font-bold\r\n                    text-brand-navy\r\n                  ",
									children: t("adminActionPage.inquiry.title")
								}), /* @__PURE__ */ jsxs("div", {
									className: "mt-5 space-y-5",
									children: [
										/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
											className: "text-xs font-medium text-brand-graphite/70",
											children: t("adminActionPage.inquiry.trackingCode")
										}), /* @__PURE__ */ jsx("p", {
											dir: "ltr",
											className: "\r\n                        mt-1 break-all\r\n                        text-sm font-semibold\r\n                        text-brand-navy\r\n                      ",
											children: preview.trackingCode
										})] }),
										/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
											className: "text-xs font-medium text-brand-graphite/70",
											children: t("adminActionPage.inquiry.customer")
										}), /* @__PURE__ */ jsx("p", {
											className: "mt-1 text-sm font-semibold text-brand-navy",
											children: preview.customerName
										})] }),
										/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
											className: "text-xs font-medium text-brand-graphite/70",
											children: t("adminActionPage.inquiry.subject")
										}), /* @__PURE__ */ jsx("p", {
											className: "mt-1 text-sm font-semibold text-brand-navy",
											children: preview.subject
										})] }),
										/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
											className: "text-xs font-medium text-brand-graphite/70",
											children: t("adminActionPage.inquiry.currentStatus")
										}), /* @__PURE__ */ jsx("p", {
											className: "mt-1 text-sm font-semibold text-brand-copper",
											children: t(`adminActionPage.status.${preview.currentStatus}`)
										})] })
									]
								})]
							}),
							updatedStatus && /* @__PURE__ */ jsxs("div", {
								role: "status",
								className: "\r\n                    rounded-xl\r\n                    border border-green-200\r\n                    bg-green-50\r\n                    p-5\r\n                    sm:p-6\r\n                  ",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ jsx(CheckCircle2, {
											size: 22,
											className: "shrink-0 text-green-700",
											"aria-hidden": "true"
										}), /* @__PURE__ */ jsx("h2", {
											className: "font-bold text-green-800",
											children: t("adminActionPage.success.title")
										})]
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-4 text-sm leading-7 text-green-800",
										children: t("adminActionPage.success.message")
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-2 text-sm font-semibold text-green-800",
										children: t(`adminActionPage.status.${updatedStatus}`)
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-4 text-sm leading-7 text-green-800",
										children: updatedStatus === "CLOSED" ? t("adminActionPage.success.closed") : t("adminActionPage.success.nextEmail")
									})
								]
							}),
							!updatedStatus && preview.allowedStatuses.length > 0 && !isDemoUnavailable && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("form", {
								onSubmit: handleSubmit,
								children: [
									/* @__PURE__ */ jsx("label", {
										htmlFor: "admin-inquiry-status",
										className: "\r\n                          text-sm font-semibold\r\n                          text-brand-navy\r\n                        ",
										children: t("adminActionPage.status.label")
									}),
									/* @__PURE__ */ jsx("select", {
										id: "admin-inquiry-status",
										name: "status",
										required: true,
										value: selectedStatus,
										disabled: isConfirming || isUpdating,
										onChange: (event) => handleStatusChange(event.target.value),
										className: "\r\n                          mt-2 min-h-12 w-full\r\n                          rounded-lg\r\n                          border border-brand-light-gray\r\n                          bg-brand-off-white\r\n                          px-4 py-3\r\n                          text-sm\r\n                          text-brand-graphite\r\n                          outline-none\r\n                          transition-colors\r\n                          focus:border-brand-copper\r\n                          focus:ring-2\r\n                          focus:ring-brand-copper/10\r\n                          disabled:cursor-not-allowed\r\n                          disabled:opacity-60\r\n                        ",
										children: preview.allowedStatuses.map((status) => /* @__PURE__ */ jsx("option", {
											value: status,
											children: t(`adminActionPage.status.${status}`)
										}, status))
									}),
									!isConfirming && /* @__PURE__ */ jsx("button", {
										type: "submit",
										disabled: !selectedStatus || isUpdating,
										className: "\r\n                            mt-6 inline-flex min-h-12\r\n                            w-full items-center justify-center\r\n                            rounded-lg\r\n                            bg-brand-copper\r\n                            px-7 py-3\r\n                            text-sm font-semibold\r\n                            text-white\r\n                            transition-colors duration-300\r\n                            hover:bg-brand-navy\r\n                            disabled:cursor-not-allowed\r\n                            disabled:opacity-60\r\n                            focus-visible:outline-2\r\n                            focus-visible:outline-offset-4\r\n                            focus-visible:outline-brand-copper\r\n                            motion-reduce:transition-none\r\n                          ",
										children: t("adminActionPage.actions.submit")
									})
								]
							}), isConfirming && /* @__PURE__ */ jsxs("div", {
								role: "alertdialog",
								"aria-labelledby": "admin-confirmation-title",
								"aria-describedby": "admin-confirmation-description",
								className: "\r\n                          mt-6 rounded-xl\r\n                          border border-brand-copper/30\r\n                          bg-brand-off-white\r\n                          p-5\r\n                          sm:p-6\r\n                        ",
								children: [
									/* @__PURE__ */ jsx("h3", {
										id: "admin-confirmation-title",
										className: "font-bold text-brand-navy",
										children: t("adminActionPage.confirmation.title")
									}),
									/* @__PURE__ */ jsx("p", {
										id: "admin-confirmation-description",
										className: "\r\n                            mt-3 text-sm leading-7\r\n                            text-brand-graphite\r\n                          ",
										children: t("adminActionPage.confirmation.description")
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-3 text-sm font-semibold text-brand-copper",
										children: t(`adminActionPage.status.${selectedStatus}`)
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-6 flex flex-col gap-3 sm:flex-row",
										children: [/* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: handleConfirmUpdate,
											disabled: isUpdating,
											className: "\r\n                              inline-flex min-h-12 flex-1\r\n                              items-center justify-center gap-2\r\n                              rounded-lg\r\n                              bg-brand-copper\r\n                              px-5 py-3\r\n                              text-sm font-semibold\r\n                              text-white\r\n                              transition-colors duration-300\r\n                              hover:bg-brand-navy\r\n                              disabled:cursor-not-allowed\r\n                              disabled:opacity-60\r\n                              focus-visible:outline-2\r\n                              focus-visible:outline-offset-4\r\n                              focus-visible:outline-brand-copper\r\n                              motion-reduce:transition-none\r\n                            ",
											children: isUpdating ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(LoaderCircle, {
												size: 18,
												className: "animate-spin",
												"aria-hidden": "true"
											}), t("adminActionPage.confirmation.updating")] }) : t("adminActionPage.confirmation.confirm")
										}), /* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: handleCancelConfirmation,
											disabled: isUpdating,
											className: "\r\n                              min-h-12 flex-1\r\n                              rounded-lg\r\n                              border border-brand-light-gray\r\n                              px-5 py-3\r\n                              text-sm font-semibold\r\n                              text-brand-graphite\r\n                              transition-colors duration-300\r\n                              hover:bg-brand-light-gray/40\r\n                              disabled:cursor-not-allowed\r\n                              disabled:opacity-60\r\n                            ",
											children: t("adminActionPage.confirmation.cancel")
										})]
									})
								]
							})] }),
							!updatedStatus && preview.allowedStatuses.length === 0 && /* @__PURE__ */ jsx("p", {
								className: "\r\n                      rounded-xl\r\n                      bg-brand-off-white\r\n                      p-5\r\n                      text-sm leading-7\r\n                      text-brand-graphite\r\n                    ",
								children: t("adminActionPage.success.closed")
							})
						]
					}),
					!isLoading && /* @__PURE__ */ jsx("div", {
						className: "mt-8 border-t border-brand-light-gray pt-6",
						children: /* @__PURE__ */ jsx("a", {
							href: `/${currentLocale}`,
							className: "\r\n                  text-sm font-semibold\r\n                  text-brand-copper\r\n                  transition-colors\r\n                  hover:text-brand-navy\r\n                ",
							children: t("adminActionPage.actions.backToHome")
						})
					})
				]
			})
		})]
	});
}
// src/pages/admin-contact-inquiry-action.tsx
var admin_contact_inquiry_action_exports = /* @__PURE__ */ __exportAll({ default: () => admin_contact_inquiry_action_default });
var admin_contact_inquiry_action_default = UNSAFE_withComponentProps(function AdminContactInquiryActionPage() {
	return /* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(AdminContactInquiryAction, {}) });
});
// src/components/shared/SectionPlaceholder.tsx
var SectionPlaceholder_exports = /* @__PURE__ */ __exportAll({ default: () => SectionPlaceholder_default });
var sectionTitleKeys = {
	services: "navigation.services",
	industries: "navigation.industries",
	products: "navigation.products",
	projects: "navigation.projects",
	contact: "navigation.contact",
	"request-quote": "navigation.requestQuote"
};
var SectionPlaceholder_default = UNSAFE_withComponentProps(function SectionPlaceholder() {
	const { locale, section } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const titleKey = section ? sectionTitleKeys[section] : void 0;
	if (!titleKey) return /* @__PURE__ */ jsxs("main", {
		className: "flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-bold text-brand-navy",
				children: "404"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-brand-graphite",
				children: t("notFound.description")
			}),
			/* @__PURE__ */ jsx(Link, {
				to: `/${currentLocale}`,
				className: "text-brand-blue underline",
				children: t("notFound.home")
			})
		]
	});
	return /* @__PURE__ */ jsxs("main", {
		className: "flex min-h-[60vh] flex-col items-center justify-center gap-5 px-6 text-center",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm font-semibold tracking-widest text-brand-copper",
				children: t("brand.name")
			}),
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-bold text-brand-navy",
				children: t(titleKey)
			}),
			/* @__PURE__ */ jsx("p", {
				className: "max-w-lg leading-8 text-brand-graphite",
				children: t("placeholder.description")
			})
		]
	});
});
// src/features/admin-auth/api/admin-auth.api.ts
async function loginAdmin(input) {
	return (await (void 0)("/api/admin-auth/login", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(input)
	})).data.admin;
}
async function getCurrentAdmin() {
	return (await (void 0)("/api/admin-auth/me", { method: "GET" })).data.admin;
}
async function logoutAdmin() {
	await (void 0)("/api/admin-auth/logout", { method: "POST" });
}
// src/pages/admin-login.tsx
var admin_login_exports = /* @__PURE__ */ __exportAll({ default: () => admin_login_default });
var admin_login_default = UNSAFE_withComponentProps(function AdminLoginPage() {
	const navigate = useNavigate();
	const { t, i18n } = useTranslation();
	const isPersian = (i18n.resolvedLanguage ?? i18n.language).startsWith("fa");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [isCheckingSession, setIsCheckingSession] = useState(true);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [errorMessage, setErrorMessage] = useState("");
	useEffect(() => {
		let isActive = true;
		async function checkSession() {
			try {
				await getCurrentAdmin();
				if (isActive) navigate("/admin/overview", { replace: true });
			} catch (error) {
				if (!isActive) return;
				if (!(error instanceof void 0) || error.status !== 401) setErrorMessage(t("adminDashboard.login.genericError"));
			} finally {
				if (isActive) setIsCheckingSession(false);
			}
		}
		checkSession();
		return () => {
			isActive = false;
		};
	}, [navigate, t]);
	async function handleSubmit(event) {
		event.preventDefault();
		if (isSubmitting) return;
		setErrorMessage("");
		setIsSubmitting(true);
		try {
			await loginAdmin({
				email: email.trim(),
				password
			});
			navigate("/admin/overview", { replace: true });
		} catch (error) {
			if (error instanceof void 0) {
				if (error.status === 401) setErrorMessage(t("adminDashboard.login.invalidCredentials"));
				else if (error.status === 429) setErrorMessage(t("adminDashboard.login.rateLimited"));
				else setErrorMessage(t("adminDashboard.login.genericError"));
			} else setErrorMessage(t("adminDashboard.login.genericError"));
		} finally {
			setIsSubmitting(false);
		}
	}
	async function toggleLanguage() {
		await i18n.changeLanguage(isPersian ? "en" : "fa");
	}
	return /* @__PURE__ */ jsxs("main", {
		dir: isPersian ? "rtl" : "ltr",
		className: "relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-navy px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full border border-white/10"
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute -bottom-48 -right-32 h-[500px] w-[500px] rounded-full border border-white/10"
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "relative grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "relative hidden min-h-[600px] flex-col justify-between overflow-hidden bg-brand-navy p-10 text-white lg:flex xl:p-14",
					children: [
						/* @__PURE__ */ jsx("div", {
							"aria-hidden": "true",
							className: "absolute -bottom-28 -left-28 h-80 w-80 rounded-full border border-white/10"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-copper",
									children: /* @__PURE__ */ jsx(ShieldCheck, {
										size: 30,
										strokeWidth: 1.7
									})
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-sm font-semibold tracking-[0.2em] text-brand-copper",
									children: "ARTA ENGINEERING"
								}),
								/* @__PURE__ */ jsx("h1", {
									className: "mt-5 max-w-sm text-3xl leading-relaxed font-semibold",
									children: t("adminDashboard.brandSubtitle")
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ jsx("div", { className: "mb-5 h-px w-16 bg-brand-copper" }), /* @__PURE__ */ jsx("p", {
								className: "text-sm leading-7 text-white/60",
								children: "ARTA ENGINEERING"
							})]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex min-h-[600px] flex-col justify-center px-6 py-10 sm:px-12 lg:px-14",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "mb-12 flex items-center justify-between",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-3 lg:hidden",
								children: [/* @__PURE__ */ jsx("div", {
									className: "flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy text-white",
									children: /* @__PURE__ */ jsx(ShieldCheck, { size: 23 })
								}), /* @__PURE__ */ jsx("span", {
									className: "text-sm font-bold tracking-wider text-brand-navy",
									children: "ARTA ENGINEERING"
								})]
							}), /* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => void toggleLanguage(),
								className: "ms-auto flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-brand-graphite transition hover:bg-brand-light-gray",
								"aria-label": t("adminDashboard.common.language"),
								children: [/* @__PURE__ */ jsx(Languages, { size: 17 }), /* @__PURE__ */ jsx("span", { children: isPersian ? t("adminDashboard.common.english") : t("adminDashboard.common.persian") })]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mb-8",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: "mb-3 text-sm font-semibold tracking-widest text-brand-copper",
									children: "ARTA ENGINEERING"
								}),
								/* @__PURE__ */ jsx("h2", {
									className: "text-2xl font-bold text-brand-navy sm:text-3xl",
									children: t("adminDashboard.login.title")
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-3 text-sm leading-7 text-brand-graphite/70",
									children: t("adminDashboard.login.description")
								})
							]
						}),
						/* @__PURE__ */ jsxs("form", {
							onSubmit: handleSubmit,
							className: "space-y-6",
							children: [
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "admin-email",
									className: "mb-2 block text-sm font-semibold text-brand-graphite",
									children: t("adminDashboard.login.email")
								}), /* @__PURE__ */ jsx("input", {
									id: "admin-email",
									type: "email",
									name: "email",
									value: email,
									onChange: (event) => setEmail(event.target.value),
									placeholder: t("adminDashboard.login.emailPlaceholder"),
									autoComplete: "username",
									required: true,
									disabled: isCheckingSession || isSubmitting,
									dir: "ltr",
									className: "w-full rounded-xl border border-brand-light-gray bg-white px-4 py-3.5 text-left text-sm text-brand-graphite outline-none transition placeholder:text-brand-graphite/40 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 disabled:cursor-not-allowed disabled:opacity-60"
								})] }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "admin-password",
									className: "mb-2 block text-sm font-semibold text-brand-graphite",
									children: t("adminDashboard.login.password")
								}), /* @__PURE__ */ jsxs("div", {
									className: "relative",
									children: [/* @__PURE__ */ jsx("input", {
										id: "admin-password",
										type: showPassword ? "text" : "password",
										name: "password",
										value: password,
										onChange: (event) => setPassword(event.target.value),
										placeholder: t("adminDashboard.login.passwordPlaceholder"),
										autoComplete: "current-password",
										required: true,
										disabled: isCheckingSession || isSubmitting,
										dir: "ltr",
										className: "w-full rounded-lg border border-brand-light-gray bg-white py-3 pl-4 pr-12 text-sm text-brand-graphite outline-none transition placeholder:text-brand-graphite/35 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10"
									}), /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setShowPassword((current) => !current),
										disabled: isCheckingSession || isSubmitting,
										className: "absolute inset-y-0 right-3 flex items-center text-brand-graphite/50 transition hover:text-brand-navy disabled:cursor-not-allowed",
										"aria-label": showPassword ? t("adminDashboard.login.hidePassword") : t("adminDashboard.login.showPassword"),
										children: showPassword ? /* @__PURE__ */ jsx(EyeOff, { size: 19 }) : /* @__PURE__ */ jsx(Eye, { size: 19 })
									})]
								})] }),
								errorMessage && /* @__PURE__ */ jsx("div", {
									role: "alert",
									className: "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700",
									children: errorMessage
								}),
								/* @__PURE__ */ jsx("button", {
									type: "submit",
									disabled: isCheckingSession || isSubmitting || !email.trim() || !password,
									className: "flex w-full items-center justify-center gap-3 rounded-xl bg-brand-copper px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-copper/90 focus:outline-none focus:ring-4 focus:ring-brand-copper/20 disabled:cursor-not-allowed disabled:opacity-60",
									children: isCheckingSession || isSubmitting ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(LoaderCircle, {
										size: 19,
										className: "animate-spin"
									}), /* @__PURE__ */ jsx("span", { children: isCheckingSession ? t("adminDashboard.common.loading") : t("adminDashboard.login.submitting") })] }) : t("adminDashboard.login.submit")
								})
							]
						}),
						/* @__PURE__ */ jsx("a", {
							href: isPersian ? "/fa" : "/en",
							className: "mt-8 inline-flex items-center justify-center gap-2 text-sm font-medium text-brand-graphite/60 transition hover:text-brand-blue",
							children: isPersian ? /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(ArrowLeft, { size: 17 }), t("adminDashboard.login.backToWebsite")] }) : /* @__PURE__ */ jsxs(Fragment, { children: [t("adminDashboard.login.backToWebsite"), /* @__PURE__ */ jsx(ArrowLeft, { size: 17 })] })
						})
					]
				})]
			})
		]
	});
});
// src/layouts/admin-layout.tsx
var admin_layout_exports = /* @__PURE__ */ __exportAll({ default: () => admin_layout_default });
var admin_layout_default = UNSAFE_withComponentProps(function AdminLayout() {
	const navigate = useNavigate();
	const { t, i18n } = useTranslation();
	const isPersian = (i18n.resolvedLanguage ?? i18n.language).startsWith("fa");
	const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
	const [admin, setAdmin] = useState(null);
	const [isCheckingSession, setIsCheckingSession] = useState(true);
	const [isLoggingOut, setIsLoggingOut] = useState(false);
	const [errorMessage, setErrorMessage] = useState("");
	const [retryCount, setRetryCount] = useState(0);
	useEffect(() => {
		let isActive = true;
		async function verifySession() {
			try {
				const currentAdmin = await getCurrentAdmin();
				if (isActive) {
					setAdmin(currentAdmin);
					setErrorMessage("");
				}
			} catch (error) {
				if (!isActive) return;
				if (error instanceof void 0 && error.status === 401) navigate("/admin/login", { replace: true });
				else setErrorMessage(t("adminDashboard.errors.generic"));
			} finally {
				if (isActive) setIsCheckingSession(false);
			}
		}
		verifySession();
		return () => {
			isActive = false;
		};
	}, [
		navigate,
		t,
		retryCount
	]);
	async function handleLogout() {
		if (isLoggingOut) return;
		setIsLoggingOut(true);
		setErrorMessage("");
		try {
			await logoutAdmin();
			navigate("/admin/login", { replace: true });
		} catch {
			setErrorMessage(t("adminDashboard.errors.generic"));
		} finally {
			setIsLoggingOut(false);
		}
	}
	if (isCheckingSession) return /* @__PURE__ */ jsx("main", {
		dir: isPersian ? "rtl" : "ltr",
		className: "flex min-h-screen items-center justify-center bg-brand-off-white",
		children: /* @__PURE__ */ jsx(LoaderCircle, {
			size: 32,
			className: "animate-spin text-brand-copper"
		})
	});
	if (!admin) return /* @__PURE__ */ jsx("main", {
		dir: isPersian ? "rtl" : "ltr",
		className: "flex min-h-screen items-center justify-center bg-brand-off-white px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "w-full max-w-md rounded-2xl border border-brand-light-gray bg-white p-8 text-center shadow-sm",
			children: [/* @__PURE__ */ jsx("p", {
				className: "text-sm leading-7 text-red-600",
				children: errorMessage || t("adminDashboard.errors.generic")
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => {
					setIsCheckingSession(true);
					setRetryCount((current) => current + 1);
				},
				className: "mt-5 rounded-xl bg-brand-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue",
				children: t("adminDashboard.common.retry")
			})]
		})
	});
	return /* @__PURE__ */ jsxs("div", {
		dir: isPersian ? "rtl" : "ltr",
		className: "min-h-screen bg-brand-off-white",
		children: [
			isMobileSidebarOpen && /* @__PURE__ */ jsx("button", {
				type: "button",
				"aria-label": isPersian ? "بستن منو" : "Close navigation",
				onClick: () => setIsMobileSidebarOpen(false),
				className: "fixed inset-0 z-30 bg-brand-navy/40 lg:hidden"
			}),
			/* @__PURE__ */ jsxs("aside", {
				className: `fixed inset-y-0 start-0 z-40 flex w-64 flex-col border-e border-brand-light-gray bg-white px-5 py-6 shadow-xl transition-transform duration-300 lg:translate-x-0 lg:shadow-none ${isMobileSidebarOpen ? "translate-x-0" : isPersian ? "translate-x-full" : "-translate-x-full"}`,
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "mb-12 flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsxs(Link, {
							to: "/admin/overview",
							onClick: () => setIsMobileSidebarOpen(false),
							className: "flex min-w-0 items-center gap-3",
							children: [/* @__PURE__ */ jsx("div", {
								className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-copper",
								children: /* @__PURE__ */ jsx(ShieldCheck, { size: 24 })
							}), /* @__PURE__ */ jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ jsx("p", {
									className: "truncate text-sm font-bold tracking-wider text-brand-navy",
									children: "ARTA ENGINEERING"
								}), /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-brand-graphite/50",
									children: t("adminDashboard.brandSubtitle")
								})]
							})]
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setIsMobileSidebarOpen(false),
							"aria-label": isPersian ? "بستن منو" : "Close navigation",
							className: "rounded-lg p-2 text-brand-graphite transition hover:bg-brand-light-gray lg:hidden",
							children: /* @__PURE__ */ jsx(X, { size: 20 })
						})]
					}),
					/* @__PURE__ */ jsxs("nav", {
						className: "flex-1 space-y-2",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "mb-4 px-3 text-xs font-semibold tracking-wider text-brand-graphite/40",
								children: t("adminDashboard.navigation.overview")
							}),
							/* @__PURE__ */ jsxs(NavLink, {
								onClick: () => setIsMobileSidebarOpen(false),
								to: "/admin/overview",
								className: ({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? "bg-brand-navy text-white" : "text-brand-graphite/70 hover:bg-brand-light-gray/60 hover:text-brand-navy"}`,
								children: [/* @__PURE__ */ jsx(LayoutDashboard, { size: 19 }), /* @__PURE__ */ jsx("span", { children: t("adminDashboard.navigation.overview") })]
							}),
							/* @__PURE__ */ jsxs(NavLink, {
								onClick: () => setIsMobileSidebarOpen(false),
								to: "/admin/quote-requests",
								className: ({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? "bg-brand-navy text-white" : "text-brand-graphite/70 hover:bg-brand-light-gray/60 hover:text-brand-navy"}`,
								children: [/* @__PURE__ */ jsx(ClipboardList, { size: 19 }), /* @__PURE__ */ jsx("span", { children: t("adminDashboard.navigation.quoteRequests") })]
							}),
							/* @__PURE__ */ jsxs(NavLink, {
								onClick: () => setIsMobileSidebarOpen(false),
								to: "/admin/contact-inquiries",
								className: ({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? "bg-brand-navy text-white" : "text-brand-graphite/70 hover:bg-brand-light-gray/60 hover:text-brand-navy"}`,
								children: [/* @__PURE__ */ jsx(MessageSquareText, { size: 19 }), /* @__PURE__ */ jsx("span", { children: t("adminDashboard.navigation.contactInquiries") })]
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "border-t border-brand-light-gray pt-5",
						children: [/* @__PURE__ */ jsx("p", {
							className: "truncate text-sm font-semibold text-brand-navy",
							dir: "ltr",
							children: admin.email
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-xs text-brand-graphite/50",
							children: t("adminDashboard.brandSubtitle")
						})]
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "min-h-screen lg:ps-64",
				children: [/* @__PURE__ */ jsxs("header", {
					className: "sticky top-0 z-20 flex h-20 items-center justify-between border-b border-brand-light-gray bg-white/95 px-5 backdrop-blur sm:px-8",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3 lg:hidden",
							children: [
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setIsMobileSidebarOpen(true),
									"aria-label": isPersian ? "باز کردن منو" : "Open navigation",
									"aria-expanded": isMobileSidebarOpen,
									className: "rounded-lg p-2 text-brand-navy transition hover:bg-brand-light-gray",
									children: /* @__PURE__ */ jsx(Menu, { size: 22 })
								}),
								/* @__PURE__ */ jsx(ShieldCheck, {
									size: 24,
									className: "text-brand-copper"
								}),
								/* @__PURE__ */ jsx("span", {
									className: "text-sm font-bold tracking-wider text-brand-navy",
									children: "ARTA ENGINEERING"
								})
							]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "hidden lg:block",
							children: /* @__PURE__ */ jsx("p", {
								className: "text-sm font-semibold text-brand-navy",
								children: t("adminDashboard.brandSubtitle")
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ jsx("span", {
								dir: "ltr",
								className: "hidden text-sm text-brand-graphite/60 sm:block",
								children: admin.email
							}), /* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => void handleLogout(),
								disabled: isLoggingOut,
								className: "inline-flex items-center gap-2 rounded-xl border border-brand-light-gray px-3 py-2.5 text-sm font-medium text-brand-graphite transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4",
								children: [isLoggingOut ? /* @__PURE__ */ jsx(LoaderCircle, {
									size: 17,
									className: "animate-spin"
								}) : /* @__PURE__ */ jsx(LogOut, { size: 17 }), /* @__PURE__ */ jsx("span", { children: isLoggingOut ? t("adminDashboard.common.loggingOut") : t("adminDashboard.common.logout") })]
							})]
						})
					]
				}), /* @__PURE__ */ jsxs("main", {
					className: "mx-auto max-w-7xl px-5 py-8 sm:px-8",
					children: [errorMessage && /* @__PURE__ */ jsx("div", {
						role: "alert",
						className: "mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700",
						children: errorMessage
					}), /* @__PURE__ */ jsx(Outlet, {})]
				})]
			})
		]
	});
});
// src/features/admin/quote-requests/admin-quote-requests.api.ts
async function getAdminQuoteRequests(input = {}) {
	const params = new URLSearchParams();
	if (input.page !== void 0) params.set("page", String(input.page));
	if (input.pageSize !== void 0) params.set("pageSize", String(input.pageSize));
	if (input.status) params.set("status", input.status);
	if (input.search?.trim()) params.set("search", input.search.trim());
	const queryString = params.toString();
	return (await (void 0)(queryString ? `/api/admin/quote-requests?${queryString}` : "/api/admin/quote-requests", { method: "GET" })).data;
}
async function getAdminQuoteRequestById(id) {
	return (await (void 0)(`/api/admin/quote-requests/${encodeURIComponent(id)}`, { method: "GET" })).data;
}
async function downloadAdminQuoteRequestAttachment(requestId, attachmentId) {
	return (void 0)(`/api/admin/quote-requests/${encodeURIComponent(requestId)}/attachments/${encodeURIComponent(attachmentId)}/download`, { method: "GET" });
}
async function updateAdminQuoteRequestStatus(requestId, toStatus) {
	await (void 0)(`/api/admin/quote-requests/${encodeURIComponent(requestId)}/status`, {
		method: "PATCH",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ toStatus })
	});
}
async function getAdminQuoteRequestStats() {
	return (await (void 0)("/api/admin/quote-requests/stats", { method: "GET" })).data;
}
// src/features/admin/contact-inquiries/admin-contact-inquiry.api.ts
async function getAdminContactInquiries(input = {}) {
	const params = new URLSearchParams();
	if (input.page !== void 0) params.set("page", String(input.page));
	if (input.pageSize !== void 0) params.set("pageSize", String(input.pageSize));
	if (input.status) params.set("status", input.status);
	if (input.search?.trim()) params.set("search", input.search.trim());
	const queryString = params.toString();
	return (await (void 0)(queryString ? `/api/admin/contact-inquiries?${queryString}` : "/api/admin/contact-inquiries", { method: "GET" })).data;
}
async function getAdminContactInquiryById(id) {
	return (await (void 0)(`/api/admin/contact-inquiries/${encodeURIComponent(id)}`, { method: "GET" })).data;
}
async function updateAdminContactInquiryStatus(inquiryId, toStatus) {
	return (await (void 0)(`/api/admin/contact-inquiries/${encodeURIComponent(inquiryId)}/status`, {
		method: "PATCH",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ toStatus })
	})).data;
}
async function getAdminContactInquiryStats() {
	return (await (void 0)("/api/admin/contact-inquiries/stats", { method: "GET" })).data;
}
// src/pages/admin-overview.tsx
var admin_overview_exports = /* @__PURE__ */ __exportAll({ default: () => admin_overview_default });
var STATUS_STYLES = {
	NEW: "bg-blue-50 text-blue-700",
	UNDER_REVIEW: "bg-amber-50 text-amber-700",
	QUOTED: "bg-emerald-50 text-emerald-700",
	CLOSED: "bg-brand-graphite/10 text-brand-graphite"
};
var CONTACT_INQUIRY_STATUS_STYLES = {
	RECEIVED: "bg-blue-50 text-blue-700",
	UNDER_REVIEW: "bg-amber-50 text-amber-700",
	REPLIED: "bg-emerald-50 text-emerald-700",
	CLOSED: "bg-brand-graphite/10 text-brand-graphite"
};
var admin_overview_default = UNSAFE_withComponentProps(function AdminOverviewPage() {
	const { t, i18n } = useTranslation();
	const navigate = useNavigate();
	const [stats, setStats] = useState(null);
	const [recentRequests, setRecentRequests] = useState([]);
	const [recentInquiries, setRecentInquiries] = useState([]);
	const [contactInquiryStats, setContactInquiryStats] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [hasError, setHasError] = useState(false);
	useEffect(() => {
		let isMounted = true;
		async function loadDashboardData() {
			try {
				setIsLoading(true);
				setHasError(false);
				const [statsResult, requestsResult, contactInquiryStatsResult, inquiriesResult] = await Promise.all([
					getAdminQuoteRequestStats(),
					getAdminQuoteRequests({
						page: 1,
						pageSize: 5
					}),
					getAdminContactInquiryStats(),
					getAdminContactInquiries({
						page: 1,
						pageSize: 5
					})
				]);
				if (isMounted) {
					setStats(statsResult);
					setRecentRequests(requestsResult.items);
					setContactInquiryStats(contactInquiryStatsResult);
					setRecentInquiries(inquiriesResult.items);
				}
			} catch (error) {
				if (!isMounted) return;
				if (error instanceof void 0 && error.status === 401) {
					navigate("/admin/login", { replace: true });
					return;
				}
				setHasError(true);
			} finally {
				if (isMounted) setIsLoading(false);
			}
		}
		loadDashboardData();
		return () => {
			isMounted = false;
		};
	}, [navigate]);
	const statCards = [
		{
			key: "totalRequests",
			value: stats?.total,
			icon: ClipboardList,
			iconStyle: "bg-brand-navy/10 text-brand-navy"
		},
		{
			key: "newRequests",
			value: stats?.new,
			icon: FilePlus2,
			iconStyle: "bg-blue-50 text-blue-700"
		},
		{
			key: "underReview",
			value: stats?.underReview,
			icon: Clock3,
			iconStyle: "bg-amber-50 text-amber-700"
		},
		{
			key: "quoted",
			value: stats?.quoted,
			icon: FileCheck2,
			iconStyle: "bg-emerald-50 text-emerald-700"
		},
		{
			key: "closed",
			value: stats?.closed,
			icon: Archive,
			iconStyle: "bg-brand-graphite/10 text-brand-graphite"
		}
	];
	const contactInquiryStatCards = [
		{
			key: "totalContactInquiries",
			value: contactInquiryStats?.total,
			icon: MessageSquareText,
			iconStyle: "bg-brand-navy/10 text-brand-navy"
		},
		{
			key: "receivedInquiries",
			value: contactInquiryStats?.received,
			icon: Mail,
			iconStyle: "bg-blue-50 text-blue-700"
		},
		{
			key: "underReviewInquiries",
			value: contactInquiryStats?.underReview,
			icon: Clock3,
			iconStyle: "bg-amber-50 text-amber-700"
		},
		{
			key: "repliedInquiries",
			value: contactInquiryStats?.replied,
			icon: CheckCircle2,
			iconStyle: "bg-emerald-50 text-emerald-700"
		},
		{
			key: "closedInquiries",
			value: contactInquiryStats?.closed,
			icon: Archive,
			iconStyle: "bg-brand-graphite/10 text-brand-graphite"
		}
	];
	function formatDate(dateString) {
		return new Intl.DateTimeFormat(i18n.language, { dateStyle: "medium" }).format(new Date(dateString));
	}
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("div", {
					className: "mb-3 flex items-center gap-2 text-sm font-medium text-brand-copper",
					children: [/* @__PURE__ */ jsx(LayoutDashboard, { size: 17 }), /* @__PURE__ */ jsx("span", { children: "ARTA ENGINEERING / ADMIN" })]
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "text-2xl font-bold text-brand-navy sm:text-3xl",
					children: t("adminDashboard.overview.title")
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-3 max-w-2xl text-sm leading-7 text-brand-graphite/60",
					children: t("adminDashboard.overview.description")
				})
			] }),
			/* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5",
				children: statCards.map((card) => {
					const Icon = card.icon;
					return /* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-brand-light-gray bg-white p-5 shadow-sm",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ jsx("p", {
								className: "text-sm font-medium text-brand-graphite/60",
								children: t(`adminDashboard.overview.${card.key}`)
							}), /* @__PURE__ */ jsx("div", {
								className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.iconStyle}`,
								children: /* @__PURE__ */ jsx(Icon, { size: 20 })
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "mt-5",
							children: isLoading ? /* @__PURE__ */ jsx("div", { className: "h-9 w-16 animate-pulse rounded-lg bg-brand-light-gray" }) : /* @__PURE__ */ jsx("p", {
								className: "text-3xl font-bold tabular-nums text-brand-navy",
								children: card.value ?? "—"
							})
						})]
					}, card.key);
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "text-lg font-bold text-brand-navy",
					children: t("adminDashboard.overview.contactInquiryStatistics")
				}), /* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5",
					children: contactInquiryStatCards.map((card) => {
						const Icon = card.icon;
						return /* @__PURE__ */ jsxs("div", {
							className: "rounded-2xl border border-brand-light-gray bg-white p-5 shadow-sm",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ jsx("p", {
									className: "text-sm font-medium text-brand-graphite/60",
									children: t(`adminDashboard.overview.${card.key}`)
								}), /* @__PURE__ */ jsx("div", {
									className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.iconStyle}`,
									children: /* @__PURE__ */ jsx(Icon, { size: 20 })
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "mt-5",
								children: isLoading ? /* @__PURE__ */ jsx("div", { className: "h-9 w-16 animate-pulse rounded-lg bg-brand-light-gray" }) : /* @__PURE__ */ jsx("p", {
									className: "text-3xl font-bold tabular-nums text-brand-navy",
									children: card.value ?? "—"
								})
							})]
						}, card.key);
					})
				})]
			}),
			hasError && /* @__PURE__ */ jsxs("div", {
				role: "alert",
				className: "flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ jsx("p", {
					className: "text-sm text-red-700",
					children: t("adminDashboard.overview.loadError")
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => navigate(0),
					className: "text-sm font-semibold text-red-700 underline underline-offset-4",
					children: t("adminDashboard.common.retry")
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between gap-4 border-b border-brand-light-gray p-5 sm:px-6",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "text-lg font-bold text-brand-navy",
							children: t("adminDashboard.overview.recentRequests")
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => navigate("/admin/quote-requests"),
							className: "shrink-0 text-sm font-semibold text-brand-copper transition-colors hover:text-brand-navy",
							children: t("adminDashboard.overview.viewAll")
						})]
					}),
					isLoading && /* @__PURE__ */ jsx("div", {
						className: "divide-y divide-brand-light-gray",
						children: Array.from({ length: 5 }).map((_, index) => /* @__PURE__ */ jsxs("div", {
							className: "flex animate-pulse items-center gap-4 px-5 py-5 sm:px-6",
							children: [
								/* @__PURE__ */ jsx("div", { className: "h-4 w-28 rounded bg-brand-light-gray" }),
								/* @__PURE__ */ jsx("div", { className: "h-4 flex-1 rounded bg-brand-light-gray" }),
								/* @__PURE__ */ jsx("div", { className: "h-4 w-24 rounded bg-brand-light-gray" })
							]
						}, index))
					}),
					!isLoading && !hasError && recentRequests.length === 0 && /* @__PURE__ */ jsx("div", {
						className: "px-6 py-12 text-center",
						children: /* @__PURE__ */ jsx("p", {
							className: "text-sm text-brand-graphite/60",
							children: t("adminDashboard.overview.noRecentRequests")
						})
					}),
					!isLoading && !hasError && recentRequests.length > 0 && /* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full min-w-[760px] text-sm",
							children: [/* @__PURE__ */ jsx("thead", {
								className: "bg-brand-light-gray/40 text-brand-graphite/60",
								children: /* @__PURE__ */ jsxs("tr", { children: [
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start font-semibold sm:px-6",
										children: t("adminDashboard.quoteRequests.columns.reference")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start font-semibold",
										children: t("adminDashboard.quoteRequests.columns.customer")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start font-semibold",
										children: t("adminDashboard.quoteRequests.columns.product")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start font-semibold",
										children: t("adminDashboard.quoteRequests.columns.status")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start font-semibold sm:px-6",
										children: t("adminDashboard.quoteRequests.columns.date")
									})
								] })
							}), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-brand-light-gray",
								children: recentRequests.map((request) => /* @__PURE__ */ jsxs("tr", {
									className: "transition-colors hover:bg-brand-light-gray/20",
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-4 sm:px-6",
											children: /* @__PURE__ */ jsx("button", {
												type: "button",
												onClick: () => navigate(`/admin/quote-requests/${request.id}`),
												className: "font-semibold text-brand-copper transition-colors hover:text-brand-navy",
												children: request.referenceCode
											})
										}),
										/* @__PURE__ */ jsxs("td", {
											className: "px-5 py-4",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "font-medium text-brand-navy",
												children: [
													request.firstName,
													" ",
													request.lastName
												]
											}), /* @__PURE__ */ jsx("div", {
												className: "mt-1 text-xs text-brand-graphite/50",
												children: request.email
											})]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-4",
											children: /* @__PURE__ */ jsx("span", {
												className: "text-brand-graphite",
												children: request.productSlug
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-4",
											children: /* @__PURE__ */ jsx("span", {
												className: `inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[request.status]}`,
												children: t(`adminDashboard.status.${request.status}`)
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-4 text-brand-graphite/60 sm:px-6",
											children: formatDate(request.createdAt)
										})
									]
								}, request.id))
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-between gap-4 border-b border-brand-light-gray p-5 sm:px-6",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "text-lg font-bold text-brand-navy",
							children: t("adminDashboard.overview.recentContactInquiries")
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => navigate("/admin/contact-inquiries"),
							className: "shrink-0 text-sm font-semibold text-brand-copper transition-colors hover:text-brand-navy",
							children: t("adminDashboard.overview.viewAll")
						})]
					}),
					isLoading && /* @__PURE__ */ jsx("div", {
						className: "divide-y divide-brand-light-gray",
						children: Array.from({ length: 5 }).map((_, index) => /* @__PURE__ */ jsxs("div", {
							className: "flex animate-pulse items-center gap-4 px-5 py-5 sm:px-6",
							children: [
								/* @__PURE__ */ jsx("div", { className: "h-4 w-32 rounded bg-brand-light-gray" }),
								/* @__PURE__ */ jsx("div", { className: "h-4 flex-1 rounded bg-brand-light-gray" }),
								/* @__PURE__ */ jsx("div", { className: "h-4 w-24 rounded bg-brand-light-gray" })
							]
						}, index))
					}),
					!isLoading && !hasError && recentInquiries.length === 0 && /* @__PURE__ */ jsx("div", {
						className: "px-6 py-12 text-center",
						children: /* @__PURE__ */ jsx("p", {
							className: "text-sm text-brand-graphite/60",
							children: t("adminDashboard.overview.noRecentContactInquiries")
						})
					}),
					!isLoading && !hasError && recentInquiries.length > 0 && /* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full min-w-[760px] text-sm",
							children: [/* @__PURE__ */ jsx("thead", {
								className: "bg-brand-light-gray/40 text-brand-graphite/60",
								children: /* @__PURE__ */ jsxs("tr", { children: [
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start font-semibold sm:px-6",
										children: t("adminDashboard.contactInquiries.columns.trackingCode")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start font-semibold",
										children: t("adminDashboard.contactInquiries.columns.sender")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start font-semibold",
										children: t("adminDashboard.contactInquiries.columns.subject")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start font-semibold",
										children: t("adminDashboard.contactInquiries.columns.status")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start font-semibold sm:px-6",
										children: t("adminDashboard.contactInquiries.columns.date")
									})
								] })
							}), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-brand-light-gray",
								children: recentInquiries.map((inquiry) => /* @__PURE__ */ jsxs("tr", {
									className: "transition-colors hover:bg-brand-light-gray/20",
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-4 sm:px-6",
											children: /* @__PURE__ */ jsx("button", {
												type: "button",
												dir: "ltr",
												onClick: () => navigate(`/admin/contact-inquiries/${inquiry.id}`),
												className: "font-semibold text-brand-copper transition-colors hover:text-brand-navy",
												children: inquiry.trackingCode
											})
										}),
										/* @__PURE__ */ jsxs("td", {
											className: "px-5 py-4",
											children: [/* @__PURE__ */ jsx("div", {
												className: "font-medium text-brand-navy",
												children: inquiry.fullName
											}), /* @__PURE__ */ jsx("div", {
												dir: "ltr",
												className: "mt-1 text-xs text-brand-graphite/50",
												children: inquiry.email
											})]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "max-w-64 px-5 py-4",
											children: /* @__PURE__ */ jsx("span", {
												className: "block truncate text-brand-graphite",
												title: inquiry.subject,
												children: inquiry.subject
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-4",
											children: /* @__PURE__ */ jsx("span", {
												className: `inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${CONTACT_INQUIRY_STATUS_STYLES[inquiry.status]}`,
												children: t(`adminDashboard.status.${inquiry.status}`)
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4 text-brand-graphite/60 sm:px-6",
											children: formatDate(inquiry.createdAt)
										})
									]
								}, inquiry.id))
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "rounded-2xl border border-brand-light-gray bg-white p-6 shadow-sm sm:p-8",
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex items-start gap-4",
					children: [/* @__PURE__ */ jsx("div", {
						className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-brand-copper",
						children: /* @__PURE__ */ jsx(ShieldCheck, { size: 25 })
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
						className: "text-lg font-bold text-brand-navy",
						children: t("adminDashboard.overview.welcome")
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm leading-7 text-brand-graphite/60",
						children: t("adminDashboard.overview.description")
					})] })]
				})
			})
		]
	});
});
// src/pages/admin-quote-requests.tsx
var admin_quote_requests_exports = /* @__PURE__ */ __exportAll({ default: () => admin_quote_requests_default });
var PAGE_SIZE$1 = 10;
var STATUS_OPTIONS$1 = [
	"ALL",
	"NEW",
	"UNDER_REVIEW",
	"QUOTED",
	"CLOSED"
];
var INITIAL_PAGINATION$1 = {
	page: 1,
	pageSize: PAGE_SIZE$1,
	total: 0,
	totalPages: 0
};
var admin_quote_requests_default = UNSAFE_withComponentProps(function AdminQuoteRequestsPage() {
	const navigate = useNavigate();
	const { t, i18n } = useTranslation();
	const isPersian = (i18n.resolvedLanguage ?? i18n.language).startsWith("fa");
	const [requests, setRequests] = useState([]);
	const [retryCount, setRetryCount] = useState(0);
	const [pagination, setPagination] = useState(INITIAL_PAGINATION$1);
	const [searchInput, setSearchInput] = useState("");
	const [appliedSearch, setAppliedSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("ALL");
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState("");
	const [page, setPage] = useState(1);
	useEffect(() => {
		let isActive = true;
		async function fetchRequests() {
			setIsLoading(true);
			setErrorMessage("");
			try {
				const result = await getAdminQuoteRequests({
					page,
					pageSize: PAGE_SIZE$1,
					status: statusFilter === "ALL" ? void 0 : statusFilter,
					search: appliedSearch || void 0
				});
				if (!isActive) return;
				setRequests(result.items);
				setPagination(result.pagination);
			} catch (error) {
				if (!isActive) return;
				if (error instanceof void 0 && error.status === 401) {
					navigate("/admin/login", { replace: true });
					return;
				}
				setErrorMessage(t("adminDashboard.quoteRequests.loadError"));
			} finally {
				if (isActive) setIsLoading(false);
			}
		}
		fetchRequests();
		return () => {
			isActive = false;
		};
	}, [
		page,
		statusFilter,
		appliedSearch,
		navigate,
		t,
		retryCount
	]);
	function handleSearch(event) {
		event.preventDefault();
		setPage(1);
		setAppliedSearch(searchInput.trim());
	}
	function handleClearFilters() {
		setSearchInput("");
		setAppliedSearch("");
		setStatusFilter("ALL");
		setPage(1);
	}
	function handleStatusChange(value) {
		setStatusFilter(value);
		setPage(1);
	}
	function formatDate(value) {
		return new Intl.DateTimeFormat(isPersian ? "fa-IR" : "en-US", {
			year: "numeric",
			month: "short",
			day: "numeric"
		}).format(new Date(value));
	}
	function getStatusStyle(status) {
		return {
			NEW: "bg-blue-50 text-blue-700",
			UNDER_REVIEW: "bg-amber-50 text-amber-700",
			QUOTED: "bg-emerald-50 text-emerald-700",
			CLOSED: "bg-gray-100 text-gray-600"
		}[status];
	}
	const hasFilters = appliedSearch !== "" || statusFilter !== "ALL";
	const startItem = pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.pageSize + 1;
	const endItem = Math.min(pagination.page * pagination.pageSize, pagination.total);
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("div", {
					className: "mb-3 flex items-center gap-2 text-sm font-medium text-brand-copper",
					children: [/* @__PURE__ */ jsx(ClipboardList, { size: 17 }), /* @__PURE__ */ jsx("span", { children: "ARTA ENGINEERING / ADMIN" })]
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "text-2xl font-bold text-brand-navy sm:text-3xl",
					children: t("adminDashboard.quoteRequests.title")
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-3 max-w-2xl text-sm leading-7 text-brand-graphite/60",
					children: t("adminDashboard.quoteRequests.description")
				})
			] }),
			/* @__PURE__ */ jsx("div", {
				className: "rounded-2xl border border-brand-light-gray bg-white p-5 shadow-sm sm:p-6",
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-5 lg:flex-row lg:items-end",
					children: [
						/* @__PURE__ */ jsxs("form", {
							onSubmit: handleSearch,
							className: "flex-1",
							children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "quote-request-search",
								className: "mb-2 block text-sm font-semibold text-brand-graphite",
								children: t("adminDashboard.quoteRequests.searchLabel")
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "relative min-w-0 flex-1",
									children: [/* @__PURE__ */ jsx(Search, {
										size: 18,
										className: `absolute top-1/2 -translate-y-1/2 text-brand-graphite/40 ${isPersian ? "right-4" : "left-4"}`
									}), /* @__PURE__ */ jsx("input", {
										id: "quote-request-search",
										type: "search",
										value: searchInput,
										onChange: (event) => setSearchInput(event.target.value),
										placeholder: t("adminDashboard.quoteRequests.searchPlaceholder"),
										className: `w-full rounded-xl border border-brand-light-gray bg-white py-3 text-sm text-brand-graphite outline-none transition placeholder:text-brand-graphite/40 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 ${isPersian ? "pl-4 pr-11" : "pl-11 pr-4"}`
									})]
								}), /* @__PURE__ */ jsxs("button", {
									type: "submit",
									className: "flex shrink-0 items-center gap-2 rounded-xl bg-brand-navy px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue",
									children: [/* @__PURE__ */ jsx(Search, { size: 17 }), /* @__PURE__ */ jsx("span", { children: t("adminDashboard.common.search") })]
								})]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "w-full lg:w-60",
							children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "quote-request-status",
								className: "mb-2 block text-sm font-semibold text-brand-graphite",
								children: t("adminDashboard.quoteRequests.statusFilter")
							}), /* @__PURE__ */ jsx("select", {
								id: "quote-request-status",
								value: statusFilter,
								onChange: (event) => handleStatusChange(event.target.value),
								className: "w-full rounded-xl border border-brand-light-gray bg-white px-4 py-3 text-sm text-brand-graphite outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10",
								children: STATUS_OPTIONS$1.map((status) => /* @__PURE__ */ jsx("option", {
									value: status,
									children: status === "ALL" ? t("adminDashboard.quoteRequests.allStatuses") : t(`adminDashboard.status.${status}`)
								}, status))
							})]
						}),
						hasFilters && /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: handleClearFilters,
							className: "flex shrink-0 items-center justify-center gap-2 rounded-xl border border-brand-light-gray px-4 py-3 text-sm font-medium text-brand-graphite transition hover:bg-brand-light-gray/50",
							children: [/* @__PURE__ */ jsx(X, { size: 17 }), /* @__PURE__ */ jsx("span", { children: t("adminDashboard.quoteRequests.clearFilters") })]
						})
					]
				})
			}),
			errorMessage && /* @__PURE__ */ jsxs("div", {
				role: "alert",
				className: "flex flex-col gap-4 rounded-xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ jsx("p", {
					className: "text-sm leading-6 text-red-700",
					children: errorMessage
				}), /* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => setRetryCount((current) => current + 1),
					className: "inline-flex items-center gap-2 self-start rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100 sm:self-auto",
					children: [/* @__PURE__ */ jsx(RotateCcw, { size: 16 }), t("adminDashboard.common.retry")]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-2 border-b border-brand-light-gray px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-bold text-brand-navy",
							children: t("adminDashboard.overview.recentRequests")
						}), /* @__PURE__ */ jsx("span", {
							className: "text-xs text-brand-graphite/50",
							children: t("adminDashboard.quoteRequests.showing", {
								from: startItem,
								to: endItem,
								total: pagination.total
							})
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full min-w-[1050px] border-collapse text-start",
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
								className: "bg-brand-off-white/70 text-xs font-semibold text-brand-graphite/65",
								children: [
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.quoteRequests.columns.reference")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.quoteRequests.columns.customer")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.quoteRequests.columns.email")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.quoteRequests.columns.product")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.quoteRequests.columns.requestType")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.quoteRequests.columns.quantity")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.quoteRequests.columns.status")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.quoteRequests.columns.date")
									})
								]
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-brand-light-gray",
								children: isLoading ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsxs("td", {
									colSpan: 8,
									className: "px-5 py-16 text-center",
									children: [/* @__PURE__ */ jsx(LoaderCircle, {
										size: 28,
										className: "mx-auto animate-spin text-brand-copper"
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-4 text-sm text-brand-graphite/60",
										children: t("adminDashboard.common.loading")
									})]
								}) }) : errorMessage ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
									colSpan: 8,
									className: "px-5 py-16 text-center text-sm text-brand-graphite/50",
									children: t("adminDashboard.quoteRequests.loadError")
								}) }) : requests.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsxs("td", {
									colSpan: 8,
									className: "px-5 py-16 text-center",
									children: [
										/* @__PURE__ */ jsx(ClipboardList, {
											size: 30,
											className: "mx-auto text-brand-graphite/30"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-4 font-semibold text-brand-navy",
											children: t("adminDashboard.quoteRequests.emptyTitle")
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-2 text-sm text-brand-graphite/50",
											children: t("adminDashboard.quoteRequests.emptyDescription")
										})
									]
								}) }) : requests.map((request) => /* @__PURE__ */ jsxs("tr", {
									className: "text-sm transition hover:bg-brand-off-white/50",
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4 font-semibold text-brand-navy",
											dir: "ltr",
											children: /* @__PURE__ */ jsx(Link, {
												to: `/admin/quote-requests/${request.id}`,
												className: "transition hover:text-brand-copper hover:underline",
												children: request.referenceCode
											})
										}),
										/* @__PURE__ */ jsxs("td", {
											className: "whitespace-nowrap px-5 py-4 font-medium text-brand-graphite",
											children: [
												request.firstName,
												" ",
												request.lastName
											]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4 text-brand-graphite/65",
											dir: "ltr",
											children: request.email
										}),
										/* @__PURE__ */ jsxs("td", {
											className: "whitespace-nowrap px-5 py-4 text-brand-graphite",
											children: [/* @__PURE__ */ jsx("span", {
												dir: "ltr",
												children: request.productSlug
											}), /* @__PURE__ */ jsx("span", {
												className: "mt-1 block text-xs text-brand-graphite/45",
												children: request.productCategory
											})]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4 text-brand-graphite",
											children: t(`adminDashboard.requestTypes.${request.requestType}`)
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-5 py-4 tabular-nums text-brand-graphite",
											children: request.quantity === null ? "—" : request.quantity.toLocaleString(isPersian ? "fa-IR" : "en-US")
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4",
											children: /* @__PURE__ */ jsx("span", {
												className: `inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(request.status)}`,
												children: t(`adminDashboard.status.${request.status}`)
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4 text-xs text-brand-graphite/60",
											dir: "ltr",
											children: formatDate(request.createdAt)
										})
									]
								}, request.id))
							})]
						})
					}),
					!isLoading && !errorMessage && pagination.totalPages > 0 && /* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-4 border-t border-brand-light-gray px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-sm text-brand-graphite/60",
							children: t("adminDashboard.quoteRequests.showing", {
								from: startItem,
								to: endItem,
								total: pagination.total
							})
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between gap-3 sm:justify-end",
							children: [
								/* @__PURE__ */ jsxs("button", {
									type: "button",
									disabled: page <= 1,
									onClick: () => setPage((current) => Math.max(1, current - 1)),
									className: "inline-flex items-center gap-2 rounded-lg border border-brand-light-gray px-3 py-2 text-sm font-medium text-brand-graphite transition hover:bg-brand-off-white disabled:cursor-not-allowed disabled:opacity-40",
									children: [isPersian ? /* @__PURE__ */ jsx(ChevronRight, { size: 17 }) : /* @__PURE__ */ jsx(ChevronLeft, { size: 17 }), t("adminDashboard.quoteRequests.previousPage")]
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "whitespace-nowrap text-sm tabular-nums text-brand-graphite/70",
									children: [
										pagination.page.toLocaleString(isPersian ? "fa-IR" : "en-US"),
										" / ",
										pagination.totalPages.toLocaleString(isPersian ? "fa-IR" : "en-US")
									]
								}),
								/* @__PURE__ */ jsxs("button", {
									type: "button",
									disabled: page >= pagination.totalPages,
									onClick: () => setPage((current) => Math.min(pagination.totalPages, current + 1)),
									className: "inline-flex items-center gap-2 rounded-lg border border-brand-light-gray px-3 py-2 text-sm font-medium text-brand-graphite transition hover:bg-brand-off-white disabled:cursor-not-allowed disabled:opacity-40",
									children: [t("adminDashboard.quoteRequests.nextPage"), isPersian ? /* @__PURE__ */ jsx(ChevronLeft, { size: 17 }) : /* @__PURE__ */ jsx(ChevronRight, { size: 17 })]
								})
							]
						})]
					})
				]
			})
		]
	});
});
// src/pages/admin-quote-request-detail.tsx
var admin_quote_request_detail_exports = /* @__PURE__ */ __exportAll({ default: () => admin_quote_request_detail_default });
var ALLOWED_NEXT_STATUSES$1 = {
	NEW: ["UNDER_REVIEW", "CLOSED"],
	UNDER_REVIEW: ["QUOTED", "CLOSED"],
	QUOTED: ["CLOSED"],
	CLOSED: []
};
var admin_quote_request_detail_default = UNSAFE_withComponentProps(function AdminQuoteRequestDetailPage() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { t, i18n } = useTranslation();
	const isPersian = (i18n.resolvedLanguage ?? i18n.language).startsWith("fa");
	const [request, setRequest] = useState(null);
	const [downloadingAttachmentId, setDownloadingAttachmentId] = useState(null);
	const [selectedStatus, setSelectedStatus] = useState("");
	const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
	const [statusUpdateMessage, setStatusUpdateMessage] = useState("");
	const [statusUpdateError, setStatusUpdateError] = useState("");
	const [downloadError, setDownloadError] = useState("");
	const [isLoading, setIsLoading] = useState(true);
	const [errorType, setErrorType] = useState(null);
	useEffect(() => {
		let isActive = true;
		async function fetchRequest() {
			if (!id) {
				setErrorType("notFound");
				setIsLoading(false);
				return;
			}
			setIsLoading(true);
			setErrorType(null);
			try {
				const result = await getAdminQuoteRequestById(id);
				if (isActive) setRequest(result);
			} catch (error) {
				if (!isActive) return;
				if (error instanceof void 0 && error.status === 401) {
					navigate("/admin/login", { replace: true });
					return;
				}
				if (error instanceof void 0 && error.status === 404) setErrorType("notFound");
				else setErrorType("loadError");
			} finally {
				if (isActive) setIsLoading(false);
			}
		}
		fetchRequest();
		return () => {
			isActive = false;
		};
	}, [id, navigate]);
	async function handleStatusUpdate() {
		if (!id || !request || !selectedStatus || isUpdatingStatus) return;
		if (!window.confirm(t("adminDashboard.actions.confirmUpdate"))) return;
		setIsUpdatingStatus(true);
		setStatusUpdateError("");
		setStatusUpdateMessage("");
		try {
			await updateAdminQuoteRequestStatus(request.id, selectedStatus);
			const updatedRequest = await getAdminQuoteRequestById(id);
			setRequest(updatedRequest);
			setSelectedStatus("");
			setStatusUpdateMessage(t("adminDashboard.actions.statusUpdated"));
		} catch (error) {
			if (error instanceof void 0 && error.status === 401) {
				navigate("/admin/login", { replace: true });
				return;
			}
			if (error instanceof void 0 && error.code === "INVALID_STATUS_TRANSITION") setStatusUpdateError(t("adminDashboard.actions.invalidTransition"));
			else if (error instanceof void 0 && error.status === 409) setStatusUpdateError(t("adminDashboard.actions.statusConflict"));
			else setStatusUpdateError(t("adminDashboard.actions.updateError"));
		} finally {
			setIsUpdatingStatus(false);
		}
	}
	async function handleDownloadAttachment(attachmentId) {
		if (!request || downloadingAttachmentId) return;
		const attachment = request.attachments.find((item) => item.id === attachmentId);
		if (!attachment) return;
		setDownloadingAttachmentId(attachmentId);
		setDownloadError("");
		try {
			const result = await downloadAdminQuoteRequestAttachment(request.id, attachmentId);
			const objectUrl = window.URL.createObjectURL(result.blob);
			const link = document.createElement("a");
			link.href = objectUrl;
			link.download = result.filename || attachment.originalFilename;
			document.body.appendChild(link);
			link.click();
			link.remove();
			window.setTimeout(() => {
				window.URL.revokeObjectURL(objectUrl);
			}, 1e3);
		} catch (error) {
			if (error instanceof void 0 && error.status === 401) {
				navigate("/admin/login", { replace: true });
				return;
			}
			setDownloadError(t("adminDashboard.requestDetails.downloadError"));
		} finally {
			setDownloadingAttachmentId(null);
		}
	}
	function formatDate(value) {
		return new Intl.DateTimeFormat(isPersian ? "fa-IR" : "en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		}).format(new Date(value));
	}
	function formatFileSize(value) {
		const bytes = Number(value);
		if (!Number.isFinite(bytes) || bytes < 0) return "—";
		if (bytes < 1024) return `${bytes} B`;
		if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
		return `${(bytes / 1048576).toFixed(2)} MB`;
	}
	function getStatusStyle(status) {
		return {
			NEW: "bg-blue-50 text-blue-700",
			UNDER_REVIEW: "bg-amber-50 text-amber-700",
			QUOTED: "bg-emerald-50 text-emerald-700",
			CLOSED: "bg-gray-100 text-gray-600"
		}[status];
	}
	const backLink = /* @__PURE__ */ jsxs(Link, {
		to: "/admin/quote-requests",
		className: "inline-flex items-center gap-2 text-sm font-medium text-brand-graphite/60 transition hover:text-brand-blue",
		children: [isPersian ? /* @__PURE__ */ jsx(ArrowRight, { size: 17 }) : /* @__PURE__ */ jsx(ArrowLeft, { size: 17 }), t("adminDashboard.quoteRequests.title")]
	});
	if (isLoading) return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-80 flex-col items-center justify-center",
		children: [/* @__PURE__ */ jsx(LoaderCircle, {
			size: 30,
			className: "animate-spin text-brand-copper"
		}), /* @__PURE__ */ jsx("p", {
			className: "mt-4 text-sm text-brand-graphite/60",
			children: t("adminDashboard.common.loading")
		})]
	});
	if (errorType || !request) return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [backLink, /* @__PURE__ */ jsxs("div", {
			className: "rounded-2xl border border-brand-light-gray bg-white p-8 text-center shadow-sm",
			children: [/* @__PURE__ */ jsx(FileText, {
				size: 32,
				className: "mx-auto text-brand-graphite/30"
			}), /* @__PURE__ */ jsx("p", {
				className: "mt-4 text-sm leading-7 text-brand-graphite/70",
				children: errorType === "notFound" ? t("adminDashboard.requestDetails.notFound") : t("adminDashboard.requestDetails.loadError")
			})]
		})]
	});
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-5",
				children: [backLink, /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
					className: "mb-3 flex items-center gap-2 text-sm font-medium text-brand-copper",
					children: [/* @__PURE__ */ jsx(FileText, { size: 17 }), /* @__PURE__ */ jsx("span", { children: "ARTA ENGINEERING / ADMIN" })]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-bold text-brand-navy sm:text-3xl",
						children: t("adminDashboard.requestDetails.title")
					}), /* @__PURE__ */ jsx("p", {
						dir: "ltr",
						className: "mt-2 text-sm font-semibold text-brand-graphite/60",
						children: request.referenceCode
					})] }), /* @__PURE__ */ jsx("span", {
						className: `inline-flex w-fit rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(request.status)}`,
						children: t(`adminDashboard.status.${request.status}`)
					})]
				})] })]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "rounded-2xl border border-brand-light-gray bg-white p-5 shadow-sm sm:p-6",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "mb-5",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-bold text-brand-navy",
							children: t("adminDashboard.actions.updateStatus")
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm text-brand-graphite/55",
							children: t("adminDashboard.requestDetails.statusHistory")
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-3 sm:flex-row sm:items-end",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "w-full sm:max-w-sm",
							children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "next-request-status",
								className: "mb-2 block text-sm font-medium text-brand-graphite",
								children: t("adminDashboard.quoteRequests.statusFilter")
							}), /* @__PURE__ */ jsxs("select", {
								id: "next-request-status",
								value: selectedStatus,
								onChange: (event) => {
									setSelectedStatus(event.target.value);
									setStatusUpdateError("");
									setStatusUpdateMessage("");
								},
								disabled: isUpdatingStatus || ALLOWED_NEXT_STATUSES$1[request.status].length === 0,
								className: "w-full rounded-xl border border-brand-light-gray bg-white px-4 py-3 text-sm text-brand-graphite outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 disabled:cursor-not-allowed disabled:bg-brand-off-white disabled:opacity-60",
								children: [/* @__PURE__ */ jsx("option", {
									value: "",
									disabled: true,
									children: "—"
								}), ALLOWED_NEXT_STATUSES$1[request.status].map((status) => /* @__PURE__ */ jsx("option", {
									value: status,
									children: t(`adminDashboard.status.${status}`)
								}, status))]
							})]
						}), /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => void handleStatusUpdate(),
							disabled: !selectedStatus || isUpdatingStatus,
							className: "inline-flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-50",
							children: [isUpdatingStatus ? /* @__PURE__ */ jsx(RefreshCw, {
								size: 17,
								className: "animate-spin"
							}) : /* @__PURE__ */ jsx(Save, { size: 17 }), isUpdatingStatus ? t("adminDashboard.common.saving") : t("adminDashboard.actions.updateStatus")]
						})]
					}),
					statusUpdateError && /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700",
						children: statusUpdateError
					}),
					statusUpdateMessage && /* @__PURE__ */ jsx("p", {
						role: "status",
						className: "mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700",
						children: statusUpdateMessage
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6",
					children: [/* @__PURE__ */ jsx(UserRound, {
						size: 20,
						className: "text-brand-copper"
					}), /* @__PURE__ */ jsx("h2", {
						className: "font-bold text-brand-navy",
						children: t("adminDashboard.requestDetails.customerInformation")
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "grid gap-6 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3",
					children: [
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.firstName"),
							value: request.firstName
						}),
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.lastName"),
							value: request.lastName
						}),
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.email"),
							value: request.email,
							direction: "ltr"
						}),
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.phone"),
							value: request.phone,
							direction: "ltr"
						}),
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.companyName"),
							value: request.companyName
						}),
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.country"),
							value: request.country
						}),
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.jobTitle"),
							value: request.jobTitle
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6",
					children: [/* @__PURE__ */ jsx(Package, {
						size: 20,
						className: "text-brand-copper"
					}), /* @__PURE__ */ jsx("h2", {
						className: "font-bold text-brand-navy",
						children: t("adminDashboard.requestDetails.productInformation")
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "grid gap-6 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3",
					children: [
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.product"),
							value: request.productSlug,
							direction: "ltr"
						}),
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.category"),
							value: request.productCategory,
							direction: "ltr"
						}),
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.quantity"),
							value: request.quantity === null ? null : request.quantity.toLocaleString(isPersian ? "fa-IR" : "en-US")
						}),
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.requestType"),
							value: t(`adminDashboard.requestTypes.${request.requestType}`)
						}),
						/* @__PURE__ */ jsx(DetailField$1, {
							label: t("adminDashboard.requestDetails.locale"),
							value: request.locale.toUpperCase(),
							direction: "ltr"
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6",
					children: [/* @__PURE__ */ jsx(FileText, {
						size: 20,
						className: "text-brand-copper"
					}), /* @__PURE__ */ jsx("h2", {
						className: "font-bold text-brand-navy",
						children: t("adminDashboard.requestDetails.technicalRequirements")
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "p-5 sm:p-6",
					children: /* @__PURE__ */ jsx("p", {
						className: "whitespace-pre-wrap text-sm leading-8 text-brand-graphite/75",
						dir: "auto",
						children: request.technicalRequirements || t("adminDashboard.requestDetails.noValue")
					})
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6",
					children: [/* @__PURE__ */ jsx(FileText, {
						size: 20,
						className: "text-brand-copper"
					}), /* @__PURE__ */ jsx("h2", {
						className: "font-bold text-brand-navy",
						children: t("adminDashboard.requestDetails.attachments")
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "p-5 sm:p-6",
					children: [downloadError && /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700",
						children: downloadError
					}), request.attachments.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "text-sm text-brand-graphite/50",
						children: t("adminDashboard.requestDetails.noAttachments")
					}) : /* @__PURE__ */ jsx("div", {
						className: "space-y-3",
						children: request.attachments.map((attachment) => /* @__PURE__ */ jsxs("div", {
							className: "flex flex-col gap-3 rounded-xl border border-brand-light-gray p-4 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ jsx("div", {
									className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-navy/5 text-brand-copper",
									children: /* @__PURE__ */ jsx(FileText, { size: 21 })
								}), /* @__PURE__ */ jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ jsx("p", {
										dir: "auto",
										className: "truncate text-sm font-semibold text-brand-navy",
										children: attachment.originalFilename
									}), /* @__PURE__ */ jsxs("p", {
										className: "mt-1 text-xs text-brand-graphite/50",
										children: [
											formatFileSize(attachment.fileSize),
											" · ",
											attachment.mimeType
										]
									})]
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex shrink-0 flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-xs text-brand-graphite/50",
									children: formatDate(attachment.createdAt)
								}), /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => void handleDownloadAttachment(attachment.id),
									disabled: downloadingAttachmentId !== null,
									className: "inline-flex items-center gap-2 rounded-lg bg-brand-navy px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-50",
									children: [downloadingAttachmentId === attachment.id ? /* @__PURE__ */ jsx(LoaderCircle, {
										size: 15,
										className: "animate-spin"
									}) : /* @__PURE__ */ jsx(Download, { size: 15 }), downloadingAttachmentId === attachment.id ? t("adminDashboard.requestDetails.downloading") : t("adminDashboard.requestDetails.download")]
								})]
							})]
						}, attachment.id))
					})]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6",
					children: [/* @__PURE__ */ jsx(Clock3, {
						size: 20,
						className: "text-brand-copper"
					}), /* @__PURE__ */ jsx("h2", {
						className: "font-bold text-brand-navy",
						children: t("adminDashboard.requestDetails.statusHistory")
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "p-5 sm:p-6",
					children: request.statusHistory.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "text-sm text-brand-graphite/50",
						children: t("adminDashboard.requestDetails.noValue")
					}) : /* @__PURE__ */ jsx("div", {
						className: "space-y-5",
						children: request.statusHistory.map((event) => /* @__PURE__ */ jsxs("div", {
							className: "flex gap-4",
							children: [/* @__PURE__ */ jsx("div", {
								className: "mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-navy/5 text-brand-copper",
								children: /* @__PURE__ */ jsx(Clock3, { size: 17 })
							}), /* @__PURE__ */ jsxs("div", {
								className: "min-w-0 flex-1 border-b border-brand-light-gray pb-5 last:border-0 last:pb-0",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center gap-2 text-sm",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "text-brand-graphite/60",
											children: event.fromStatus ? t(`adminDashboard.status.${event.fromStatus}`) : t("adminDashboard.requestDetails.noValue")
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-brand-graphite/40",
											children: "→"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "font-semibold text-brand-navy",
											children: t(`adminDashboard.status.${event.toStatus}`)
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-brand-graphite/50",
									children: [
										/* @__PURE__ */ jsx("span", { children: event.adminEmail || t("adminDashboard.requestDetails.system") }),
										/* @__PURE__ */ jsx("span", { children: event.source === "SYSTEM" ? t("adminDashboard.requestDetails.system") : t("adminDashboard.requestDetails.admin") }),
										/* @__PURE__ */ jsx("span", { children: formatDate(event.createdAt) })
									]
								})]
							})]
						}, event.id))
					})
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "rounded-xl border border-brand-light-gray bg-white p-5",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs text-brand-graphite/50",
						children: t("adminDashboard.requestDetails.submittedAt")
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm font-medium text-brand-navy",
						children: formatDate(request.createdAt)
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "rounded-xl border border-brand-light-gray bg-white p-5",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs text-brand-graphite/50",
						children: t("adminDashboard.requestDetails.updatedAt")
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm font-medium text-brand-navy",
						children: formatDate(request.updatedAt)
					})]
				})]
			})
		]
	});
});
function DetailField$1({ label, value, direction }) {
	const { t } = useTranslation();
	return /* @__PURE__ */ jsxs("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ jsx("p", {
			className: "mb-2 text-xs font-medium text-brand-graphite/50",
			children: label
		}), /* @__PURE__ */ jsx("p", {
			dir: direction ?? "auto",
			className: "break-words text-sm font-medium text-brand-graphite",
			children: value || t("adminDashboard.requestDetails.noValue")
		})]
	});
}
// src/pages/admin-contact-inquiries.tsx
var admin_contact_inquiries_exports = /* @__PURE__ */ __exportAll({ default: () => admin_contact_inquiries_default });
var PAGE_SIZE = 10;
var STATUS_OPTIONS = [
	"ALL",
	"RECEIVED",
	"UNDER_REVIEW",
	"REPLIED",
	"CLOSED"
];
var INITIAL_PAGINATION = {
	page: 1,
	pageSize: PAGE_SIZE,
	total: 0,
	totalPages: 0
};
var admin_contact_inquiries_default = UNSAFE_withComponentProps(function AdminContactInquiriesPage() {
	const navigate = useNavigate();
	const { t, i18n } = useTranslation();
	const isPersian = (i18n.resolvedLanguage ?? i18n.language).startsWith("fa");
	const [inquiries, setInquiries] = useState([]);
	const [retryCount, setRetryCount] = useState(0);
	const [pagination, setPagination] = useState(INITIAL_PAGINATION);
	const [searchInput, setSearchInput] = useState("");
	const [appliedSearch, setAppliedSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("ALL");
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState("");
	const [page, setPage] = useState(1);
	useEffect(() => {
		let isActive = true;
		async function fetchInquiries() {
			setIsLoading(true);
			setErrorMessage("");
			try {
				const result = await getAdminContactInquiries({
					page,
					pageSize: PAGE_SIZE,
					status: statusFilter === "ALL" ? void 0 : statusFilter,
					search: appliedSearch || void 0
				});
				if (!isActive) return;
				setInquiries(result.items);
				setPagination(result.pagination);
			} catch (error) {
				if (!isActive) return;
				if (error instanceof void 0 && error.status === 401) {
					navigate("/admin/login", { replace: true });
					return;
				}
				setErrorMessage(t("adminDashboard.contactInquiries.loadError"));
			} finally {
				if (isActive) setIsLoading(false);
			}
		}
		fetchInquiries();
		return () => {
			isActive = false;
		};
	}, [
		page,
		statusFilter,
		appliedSearch,
		navigate,
		t,
		retryCount
	]);
	function handleSearch(event) {
		event.preventDefault();
		setPage(1);
		setAppliedSearch(searchInput.trim());
	}
	function handleClearFilters() {
		setSearchInput("");
		setAppliedSearch("");
		setStatusFilter("ALL");
		setPage(1);
	}
	function handleStatusChange(value) {
		setStatusFilter(value);
		setPage(1);
	}
	function formatDate(value) {
		return new Intl.DateTimeFormat(isPersian ? "fa-IR" : "en-US", {
			year: "numeric",
			month: "short",
			day: "numeric"
		}).format(new Date(value));
	}
	function getStatusStyle(status) {
		return {
			RECEIVED: "bg-blue-50 text-blue-700",
			UNDER_REVIEW: "bg-amber-50 text-amber-700",
			REPLIED: "bg-emerald-50 text-emerald-700",
			CLOSED: "bg-gray-100 text-gray-600"
		}[status];
	}
	const hasFilters = appliedSearch !== "" || statusFilter !== "ALL";
	const startItem = pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.pageSize + 1;
	const endItem = Math.min(pagination.page * pagination.pageSize, pagination.total);
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsxs("div", {
					className: "mb-3 flex items-center gap-2 text-sm font-medium text-brand-copper",
					children: [/* @__PURE__ */ jsx(ClipboardList, { size: 17 }), /* @__PURE__ */ jsx("span", { children: "ARTA ENGINEERING / ADMIN" })]
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "text-2xl font-bold text-brand-navy sm:text-3xl",
					children: t("adminDashboard.contactInquiries.title")
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-3 max-w-2xl text-sm leading-7 text-brand-graphite/60",
					children: t("adminDashboard.contactInquiries.description")
				})
			] }),
			/* @__PURE__ */ jsx("div", {
				className: "rounded-2xl border border-brand-light-gray bg-white p-5 shadow-sm sm:p-6",
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-5 lg:flex-row lg:items-end",
					children: [
						/* @__PURE__ */ jsxs("form", {
							onSubmit: handleSearch,
							className: "flex-1",
							children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "contact-inquiry-search",
								className: "mb-2 block text-sm font-semibold text-brand-graphite",
								children: t("adminDashboard.contactInquiries.searchLabel")
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "relative min-w-0 flex-1",
									children: [/* @__PURE__ */ jsx(Search, {
										size: 18,
										className: `absolute top-1/2 -translate-y-1/2 text-brand-graphite/40 ${isPersian ? "right-4" : "left-4"}`
									}), /* @__PURE__ */ jsx("input", {
										id: "contact-inquiry-search",
										type: "search",
										value: searchInput,
										onChange: (event) => setSearchInput(event.target.value),
										placeholder: t("adminDashboard.contactInquiries.searchPlaceholder"),
										className: `w-full rounded-xl border border-brand-light-gray bg-white py-3 text-sm text-brand-graphite outline-none transition placeholder:text-brand-graphite/40 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 ${isPersian ? "pl-4 pr-11" : "pl-11 pr-4"}`
									})]
								}), /* @__PURE__ */ jsxs("button", {
									type: "submit",
									className: "flex shrink-0 items-center gap-2 rounded-xl bg-brand-navy px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue",
									children: [/* @__PURE__ */ jsx(Search, { size: 17 }), /* @__PURE__ */ jsx("span", { children: t("adminDashboard.common.search") })]
								})]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "w-full lg:w-60",
							children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "contact-inquiry-status",
								className: "mb-2 block text-sm font-semibold text-brand-graphite",
								children: t("adminDashboard.contactInquiries.statusFilter")
							}), /* @__PURE__ */ jsx("select", {
								id: "contact-inquiry-status",
								value: statusFilter,
								onChange: (event) => handleStatusChange(event.target.value),
								className: "w-full rounded-xl border border-brand-light-gray bg-white px-4 py-3 text-sm text-brand-graphite outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10",
								children: STATUS_OPTIONS.map((status) => /* @__PURE__ */ jsx("option", {
									value: status,
									children: status === "ALL" ? t("adminDashboard.contactInquiries.allStatuses") : t(`adminDashboard.status.${status}`)
								}, status))
							})]
						}),
						hasFilters && /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: handleClearFilters,
							className: "flex shrink-0 items-center justify-center gap-2 rounded-xl border border-brand-light-gray px-4 py-3 text-sm font-medium text-brand-graphite transition hover:bg-brand-light-gray/50",
							children: [/* @__PURE__ */ jsx(X, { size: 17 }), /* @__PURE__ */ jsx("span", { children: t("adminDashboard.contactInquiries.clearFilters") })]
						})
					]
				})
			}),
			errorMessage && /* @__PURE__ */ jsxs("div", {
				role: "alert",
				className: "flex flex-col gap-4 rounded-xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ jsx("p", {
					className: "text-sm leading-6 text-red-700",
					children: errorMessage
				}), /* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => setRetryCount((current) => current + 1),
					className: "inline-flex items-center gap-2 self-start rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100 sm:self-auto",
					children: [/* @__PURE__ */ jsx(RotateCcw, { size: 16 }), t("adminDashboard.common.retry")]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-2 border-b border-brand-light-gray px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-bold text-brand-navy",
							children: t("adminDashboard.contactInquiries.title")
						}), /* @__PURE__ */ jsx("span", {
							className: "text-xs text-brand-graphite/50",
							children: t("adminDashboard.contactInquiries.showing", {
								from: startItem,
								to: endItem,
								total: pagination.total
							})
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full min-w-[1050px] border-collapse text-start",
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
								className: "bg-brand-off-white/70 text-xs font-semibold text-brand-graphite/65",
								children: [
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.contactInquiries.columns.trackingCode")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.contactInquiries.columns.sender")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.contactInquiries.columns.email")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.contactInquiries.columns.company")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.contactInquiries.columns.subject")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.contactInquiries.columns.status")
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-5 py-4 text-start",
										children: t("adminDashboard.contactInquiries.columns.date")
									})
								]
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-brand-light-gray",
								children: isLoading ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsxs("td", {
									colSpan: 7,
									className: "px-5 py-16 text-center",
									children: [/* @__PURE__ */ jsx(LoaderCircle, {
										size: 28,
										className: "mx-auto animate-spin text-brand-copper"
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-4 text-sm text-brand-graphite/60",
										children: t("adminDashboard.common.loading")
									})]
								}) }) : errorMessage ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
									colSpan: 7,
									className: "px-5 py-16 text-center text-sm text-brand-graphite/50",
									children: t("adminDashboard.contactInquiries.loadError")
								}) }) : inquiries.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsxs("td", {
									colSpan: 7,
									className: "px-5 py-16 text-center",
									children: [
										/* @__PURE__ */ jsx(ClipboardList, {
											size: 30,
											className: "mx-auto text-brand-graphite/30"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-4 font-semibold text-brand-navy",
											children: t("adminDashboard.contactInquiries.emptyTitle")
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-2 text-sm text-brand-graphite/50",
											children: t("adminDashboard.contactInquiries.emptyDescription")
										})
									]
								}) }) : inquiries.map((inquiry) => /* @__PURE__ */ jsxs("tr", {
									className: "text-sm transition hover:bg-brand-off-white/50",
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4 font-semibold text-brand-navy",
											dir: "ltr",
											children: /* @__PURE__ */ jsx(Link, {
												to: `/admin/contact-inquiries/${inquiry.id}`,
												className: "transition hover:text-brand-copper hover:underline",
												children: inquiry.trackingCode
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4 font-medium text-brand-graphite",
											children: inquiry.fullName
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4 text-brand-graphite/65",
											dir: "ltr",
											children: inquiry.email
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4 text-brand-graphite",
											children: inquiry.companyName || "—"
										}),
										/* @__PURE__ */ jsx("td", {
											className: "max-w-64 px-5 py-4 text-brand-graphite",
											children: /* @__PURE__ */ jsx("span", {
												className: "block truncate",
												title: inquiry.subject,
												children: inquiry.subject
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4",
											children: /* @__PURE__ */ jsx("span", {
												className: `inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(inquiry.status)}`,
												children: t(`adminDashboard.status.${inquiry.status}`)
											})
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-5 py-4 text-xs text-brand-graphite/60",
											dir: "ltr",
											children: formatDate(inquiry.createdAt)
										})
									]
								}, inquiry.id))
							})]
						})
					}),
					!isLoading && !errorMessage && pagination.totalPages > 0 && /* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-4 border-t border-brand-light-gray px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-sm text-brand-graphite/60",
							children: t("adminDashboard.contactInquiries.showing", {
								from: startItem,
								to: endItem,
								total: pagination.total
							})
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between gap-3 sm:justify-end",
							children: [
								/* @__PURE__ */ jsxs("button", {
									type: "button",
									disabled: page <= 1,
									onClick: () => setPage((current) => Math.max(1, current - 1)),
									className: "inline-flex items-center gap-2 rounded-lg border border-brand-light-gray px-3 py-2 text-sm font-medium text-brand-graphite transition hover:bg-brand-off-white disabled:cursor-not-allowed disabled:opacity-40",
									children: [isPersian ? /* @__PURE__ */ jsx(ChevronRight, { size: 17 }) : /* @__PURE__ */ jsx(ChevronLeft, { size: 17 }), t("adminDashboard.contactInquiries.previousPage")]
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "whitespace-nowrap text-sm tabular-nums text-brand-graphite/70",
									children: [
										pagination.page.toLocaleString(isPersian ? "fa-IR" : "en-US"),
										" / ",
										pagination.totalPages.toLocaleString(isPersian ? "fa-IR" : "en-US")
									]
								}),
								/* @__PURE__ */ jsxs("button", {
									type: "button",
									disabled: page >= pagination.totalPages,
									onClick: () => setPage((current) => Math.min(pagination.totalPages, current + 1)),
									className: "inline-flex items-center gap-2 rounded-lg border border-brand-light-gray px-3 py-2 text-sm font-medium text-brand-graphite transition hover:bg-brand-off-white disabled:cursor-not-allowed disabled:opacity-40",
									children: [t("adminDashboard.contactInquiries.nextPage"), isPersian ? /* @__PURE__ */ jsx(ChevronLeft, { size: 17 }) : /* @__PURE__ */ jsx(ChevronRight, { size: 17 })]
								})
							]
						})]
					})
				]
			})
		]
	});
});
// src/pages/admin-contact-inquiry-detail.tsx
var admin_contact_inquiry_detail_exports = /* @__PURE__ */ __exportAll({ default: () => admin_contact_inquiry_detail_default });
var ALLOWED_NEXT_STATUSES = {
	RECEIVED: ["UNDER_REVIEW", "CLOSED"],
	UNDER_REVIEW: ["REPLIED", "CLOSED"],
	REPLIED: ["CLOSED"],
	CLOSED: []
};
var admin_contact_inquiry_detail_default = UNSAFE_withComponentProps(function AdminContactInquiryDetailPage() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { t, i18n } = useTranslation();
	const isPersian = (i18n.resolvedLanguage ?? i18n.language).startsWith("fa");
	const [inquiry, setInquiry] = useState(null);
	const [selectedStatus, setSelectedStatus] = useState("");
	const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
	const [statusUpdateMessage, setStatusUpdateMessage] = useState("");
	const [statusUpdateError, setStatusUpdateError] = useState("");
	const [isLoading, setIsLoading] = useState(true);
	const [errorType, setErrorType] = useState(null);
	useEffect(() => {
		let isActive = true;
		async function fetchInquiry() {
			if (!id) {
				setErrorType("notFound");
				setIsLoading(false);
				return;
			}
			setIsLoading(true);
			setErrorType(null);
			try {
				const result = await getAdminContactInquiryById(id);
				if (isActive) setInquiry(result);
			} catch (error) {
				if (!isActive) return;
				if (error instanceof void 0 && error.status === 401) {
					navigate("/admin/login", { replace: true });
					return;
				}
				if (error instanceof void 0 && error.status === 404) setErrorType("notFound");
				else setErrorType("loadError");
			} finally {
				if (isActive) setIsLoading(false);
			}
		}
		fetchInquiry();
		return () => {
			isActive = false;
		};
	}, [id, navigate]);
	async function handleStatusUpdate() {
		if (!id || !inquiry || !selectedStatus || isUpdatingStatus) return;
		if (!window.confirm(t("adminDashboard.actions.confirmUpdate"))) return;
		setIsUpdatingStatus(true);
		setStatusUpdateError("");
		setStatusUpdateMessage("");
		try {
			await updateAdminContactInquiryStatus(inquiry.id, selectedStatus);
			const updatedInquiry = await getAdminContactInquiryById(id);
			setInquiry(updatedInquiry);
			setSelectedStatus("");
			setStatusUpdateMessage(t("adminDashboard.actions.statusUpdated"));
		} catch (error) {
			if (error instanceof void 0 && error.status === 401) {
				navigate("/admin/login", { replace: true });
				return;
			}
			if (error instanceof void 0 && error.code === "INVALID_STATUS_TRANSITION") setStatusUpdateError(t("adminDashboard.actions.invalidTransition"));
			else if (error instanceof void 0 && error.status === 409) setStatusUpdateError(t("adminDashboard.actions.statusConflict"));
			else setStatusUpdateError(t("adminDashboard.actions.updateError"));
		} finally {
			setIsUpdatingStatus(false);
		}
	}
	function formatDate(value) {
		return new Intl.DateTimeFormat(isPersian ? "fa-IR" : "en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		}).format(new Date(value));
	}
	function getStatusStyle(status) {
		return {
			RECEIVED: "bg-blue-50 text-blue-700",
			UNDER_REVIEW: "bg-amber-50 text-amber-700",
			REPLIED: "bg-emerald-50 text-emerald-700",
			CLOSED: "bg-gray-100 text-gray-600"
		}[status];
	}
	const backLink = /* @__PURE__ */ jsxs(Link, {
		to: "/admin/contact-inquiries",
		className: "inline-flex items-center gap-2 text-sm font-medium text-brand-graphite/60 transition hover:text-brand-blue",
		children: [isPersian ? /* @__PURE__ */ jsx(ArrowRight, { size: 17 }) : /* @__PURE__ */ jsx(ArrowLeft, { size: 17 }), t("adminDashboard.contactInquiries.title")]
	});
	if (isLoading) return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-80 flex-col items-center justify-center",
		children: [/* @__PURE__ */ jsx(LoaderCircle, {
			size: 30,
			className: "animate-spin text-brand-copper"
		}), /* @__PURE__ */ jsx("p", {
			className: "mt-4 text-sm text-brand-graphite/60",
			children: t("adminDashboard.common.loading")
		})]
	});
	if (errorType || !inquiry) return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [backLink, /* @__PURE__ */ jsxs("div", {
			className: "rounded-2xl border border-brand-light-gray bg-white p-8 text-center shadow-sm",
			children: [/* @__PURE__ */ jsx(FileText, {
				size: 32,
				className: "mx-auto text-brand-graphite/30"
			}), /* @__PURE__ */ jsx("p", {
				className: "mt-4 text-sm leading-7 text-brand-graphite/70",
				children: errorType === "notFound" ? t("adminDashboard.contactInquiryDetails.notFound") : t("adminDashboard.contactInquiryDetails.loadError")
			})]
		})]
	});
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "space-y-5",
				children: [backLink, /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
					className: "mb-3 flex items-center gap-2 text-sm font-medium text-brand-copper",
					children: [/* @__PURE__ */ jsx(FileText, { size: 17 }), /* @__PURE__ */ jsx("span", { children: "ARTA ENGINEERING / ADMIN" })]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-bold text-brand-navy sm:text-3xl",
						children: t("adminDashboard.contactInquiryDetails.title")
					}), /* @__PURE__ */ jsx("p", {
						dir: "ltr",
						className: "mt-2 text-sm font-semibold text-brand-graphite/60",
						children: inquiry.trackingCode
					})] }), /* @__PURE__ */ jsx("span", {
						className: `inline-flex w-fit rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(inquiry.status)}`,
						children: t(`adminDashboard.status.${inquiry.status}`)
					})]
				})] })]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "rounded-2xl border border-brand-light-gray bg-white p-5 shadow-sm sm:p-6",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "mb-5",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "font-bold text-brand-navy",
							children: t("adminDashboard.actions.updateStatus")
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm text-brand-graphite/55",
							children: t("adminDashboard.contactInquiryDetails.statusHistory")
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-3 sm:flex-row sm:items-end",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "w-full sm:max-w-sm",
							children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "next-contact-inquiry-status",
								className: "mb-2 block text-sm font-medium text-brand-graphite",
								children: t("adminDashboard.contactInquiries.statusFilter")
							}), /* @__PURE__ */ jsxs("select", {
								id: "next-contact-inquiry-status",
								value: selectedStatus,
								onChange: (event) => {
									setSelectedStatus(event.target.value);
									setStatusUpdateError("");
									setStatusUpdateMessage("");
								},
								disabled: isUpdatingStatus || ALLOWED_NEXT_STATUSES[inquiry.status].length === 0,
								className: "w-full rounded-xl border border-brand-light-gray bg-white px-4 py-3 text-sm text-brand-graphite outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 disabled:cursor-not-allowed disabled:bg-brand-off-white disabled:opacity-60",
								children: [/* @__PURE__ */ jsx("option", {
									value: "",
									disabled: true,
									children: "—"
								}), ALLOWED_NEXT_STATUSES[inquiry.status].map((status) => /* @__PURE__ */ jsx("option", {
									value: status,
									children: t(`adminDashboard.status.${status}`)
								}, status))]
							})]
						}), /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => void handleStatusUpdate(),
							disabled: !selectedStatus || isUpdatingStatus,
							className: "inline-flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-50",
							children: [isUpdatingStatus ? /* @__PURE__ */ jsx(RefreshCw, {
								size: 17,
								className: "animate-spin"
							}) : /* @__PURE__ */ jsx(Save, { size: 17 }), isUpdatingStatus ? t("adminDashboard.common.saving") : t("adminDashboard.actions.updateStatus")]
						})]
					}),
					statusUpdateError && /* @__PURE__ */ jsx("p", {
						role: "alert",
						className: "mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700",
						children: statusUpdateError
					}),
					statusUpdateMessage && /* @__PURE__ */ jsx("p", {
						role: "status",
						className: "mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700",
						children: statusUpdateMessage
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6",
					children: [/* @__PURE__ */ jsx(UserRound, {
						size: 20,
						className: "text-brand-copper"
					}), /* @__PURE__ */ jsx("h2", {
						className: "font-bold text-brand-navy",
						children: t("adminDashboard.contactInquiryDetails.senderInformation")
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "grid gap-6 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3",
					children: [
						/* @__PURE__ */ jsx(DetailField, {
							label: t("adminDashboard.contactInquiryDetails.fullName"),
							value: inquiry.fullName
						}),
						/* @__PURE__ */ jsx(DetailField, {
							label: t("adminDashboard.contactInquiryDetails.email"),
							value: inquiry.email,
							direction: "ltr"
						}),
						/* @__PURE__ */ jsx(DetailField, {
							label: t("adminDashboard.contactInquiryDetails.companyName"),
							value: inquiry.companyName
						}),
						/* @__PURE__ */ jsx(DetailField, {
							label: t("adminDashboard.contactInquiryDetails.locale"),
							value: inquiry.locale,
							direction: "ltr"
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6",
					children: [/* @__PURE__ */ jsx(MessageSquareText, {
						size: 20,
						className: "text-brand-copper"
					}), /* @__PURE__ */ jsx("h2", {
						className: "font-bold text-brand-navy",
						children: t("adminDashboard.contactInquiryDetails.messageInformation")
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "space-y-6 p-5 sm:p-6",
					children: [/* @__PURE__ */ jsx(DetailField, {
						label: t("adminDashboard.contactInquiryDetails.subject"),
						value: inquiry.subject
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
						className: "mb-2 text-xs font-medium text-brand-graphite/50",
						children: t("adminDashboard.contactInquiryDetails.messageContent")
					}), /* @__PURE__ */ jsx("p", {
						dir: "auto",
						className: "whitespace-pre-wrap break-words rounded-xl bg-brand-off-white/60 p-4 text-sm leading-8 text-brand-graphite/75",
						children: inquiry.message
					})] })]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "overflow-hidden rounded-2xl border border-brand-light-gray bg-white shadow-sm",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3 border-b border-brand-light-gray px-5 py-5 sm:px-6",
					children: [/* @__PURE__ */ jsx(Clock3, {
						size: 20,
						className: "text-brand-copper"
					}), /* @__PURE__ */ jsx("h2", {
						className: "font-bold text-brand-navy",
						children: t("adminDashboard.contactInquiryDetails.statusHistory")
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "p-5 sm:p-6",
					children: inquiry.statusHistory.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "text-sm text-brand-graphite/50",
						children: t("adminDashboard.contactInquiryDetails.noValue")
					}) : /* @__PURE__ */ jsx("div", {
						className: "space-y-5",
						children: inquiry.statusHistory.map((event) => /* @__PURE__ */ jsxs("div", {
							className: "flex gap-4",
							children: [/* @__PURE__ */ jsx("div", {
								className: "mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-navy/5 text-brand-copper",
								children: /* @__PURE__ */ jsx(Clock3, { size: 17 })
							}), /* @__PURE__ */ jsxs("div", {
								className: "min-w-0 flex-1 border-b border-brand-light-gray pb-5 last:border-0 last:pb-0",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center gap-2 text-sm",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "text-brand-graphite/60",
											children: event.fromStatus ? t(`adminDashboard.status.${event.fromStatus}`) : t("adminDashboard.contactInquiryDetails.noValue")
										}),
										/* @__PURE__ */ jsx("span", {
											className: "text-brand-graphite/40",
											children: isPersian ? "←" : "→"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "font-semibold text-brand-navy",
											children: t(`adminDashboard.status.${event.toStatus}`)
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-brand-graphite/50",
									children: [/* @__PURE__ */ jsx("span", { children: event.adminEmail ?? t(`adminDashboard.contactInquiryDetails.historyActors.${event.source}`) }), /* @__PURE__ */ jsx("span", { children: formatDate(event.createdAt) })]
								})]
							})]
						}, event.id))
					})
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "rounded-xl border border-brand-light-gray bg-white p-5",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs text-brand-graphite/50",
						children: t("adminDashboard.contactInquiryDetails.submittedAt")
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm font-medium text-brand-navy",
						children: formatDate(inquiry.createdAt)
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "rounded-xl border border-brand-light-gray bg-white p-5",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs text-brand-graphite/50",
						children: t("adminDashboard.contactInquiryDetails.updatedAt")
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm font-medium text-brand-navy",
						children: formatDate(inquiry.updatedAt)
					})]
				})]
			})
		]
	});
});
function DetailField({ label, value, direction }) {
	const { t } = useTranslation();
	return /* @__PURE__ */ jsxs("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ jsx("p", {
			className: "mb-2 text-xs font-medium text-brand-graphite/50",
			children: label
		}), /* @__PURE__ */ jsx("p", {
			dir: direction ?? "auto",
			className: "break-words text-sm font-medium text-brand-graphite",
			children: value || t("adminDashboard.contactInquiryDetails.noValue")
		})]
	});
}
// src/pages/not-found.tsx
var not_found_exports = /* @__PURE__ */ __exportAll({ default: () => not_found_default });
var not_found_default = UNSAFE_withComponentProps(function NotFoundPage() {
	return /* @__PURE__ */ jsxs("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-4",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-5xl font-bold text-brand-navy",
				children: "404"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-brand-graphite",
				children: "Page Not Found"
			}),
			/* @__PURE__ */ jsx(Link, {
				to: "/en",
				className: "text-brand-blue underline",
				children: "Back to Home"
			})
		]
	});
});
// \0virtual:react-router/server-manifest
var server_manifest_default = {
	"entry": {
		"module": "/assets/entry.client-DIHWtXoQ.js",
		"imports": ["/assets/jsx-runtime-Dvfu4mSR.js"],
		"css": []
	},
	"routes": {
		"root": {
			"id": "root",
			"parentId": void 0,
			"path": "",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": true,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/root-C_c4tqZa.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/config-D8ZS_mRv.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": ["/assets/root-BiYPSL41.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/root-redirect": {
			"id": "routes/root-redirect",
			"parentId": "root",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/root-redirect-DRon4c85.js",
			"imports": ["/assets/jsx-runtime-Dvfu4mSR.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/locale-layout": {
			"id": "routes/locale-layout",
			"parentId": "root",
			"path": ":locale",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/locale-layout-CF_VljHi.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/menu-DkgJXHdE.js",
				"/assets/x-BseyrG55.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/config-D8ZS_mRv.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/home": {
			"id": "pages/home",
			"parentId": "routes/locale-layout",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/home-C9wfHI0u.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/arrow-right-BXX4SLHN.js",
				"/assets/clipboard-check-DcFojhVW.js",
				"/assets/package-search-eDNOJp1z.js",
				"/assets/OurApproach-DWJqaq71.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/IndustriesWeServe-DDna_dLR.js",
				"/assets/use-products-DCmk7G1V.js",
				"/assets/FeaturedProjects-DteWlm5y.js",
				"/assets/FinalCTA-LMLbKm5y.js",
				"/assets/PageMetadata-B6LKEHzA.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/clipboard-list-CWeDYlyO.js",
				"/assets/drafting-compass-Dw22E4wV.js",
				"/assets/factory-ElJVaJNq.js",
				"/assets/gauge-xfMrfdHr.js",
				"/assets/i18nInstance-xwDAy2u7.js",
				"/assets/droplets-BliqoyfY.js",
				"/assets/featured-projects-DdQ4oTlS.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/about": {
			"id": "pages/about",
			"parentId": "routes/locale-layout",
			"path": "about",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/about-DGgzyxnA.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/PageMetadata-B6LKEHzA.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/arrow-right-BXX4SLHN.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/eye-9sGao-Wb.js",
				"/assets/clipboard-check-DcFojhVW.js",
				"/assets/shield-check-DYcrxQKl.js",
				"/assets/FinalCTA-LMLbKm5y.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/industries": {
			"id": "pages/industries",
			"parentId": "routes/locale-layout",
			"path": "industries",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/industries-DcZgtsx2.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/IndustriesWeServe-DDna_dLR.js",
				"/assets/FinalCTA-LMLbKm5y.js",
				"/assets/PageMetadata-B6LKEHzA.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/arrow-right-BXX4SLHN.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/droplets-BliqoyfY.js",
				"/assets/factory-ElJVaJNq.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/projects": {
			"id": "pages/projects",
			"parentId": "routes/locale-layout",
			"path": "projects",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/projects-DOw9ajNM.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/FeaturedProjects-DteWlm5y.js",
				"/assets/PageMetadata-B6LKEHzA.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/arrow-right-BXX4SLHN.js",
				"/assets/droplets-BliqoyfY.js",
				"/assets/gauge-xfMrfdHr.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/featured-projects-DdQ4oTlS.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/services": {
			"id": "pages/services",
			"parentId": "routes/locale-layout",
			"path": "services",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/services-xOOUvf5W.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/arrow-right-BXX4SLHN.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/OurApproach-DWJqaq71.js",
				"/assets/FinalCTA-LMLbKm5y.js",
				"/assets/PageMetadata-B6LKEHzA.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/i18nInstance-xwDAy2u7.js",
				"/assets/clipboard-check-DcFojhVW.js",
				"/assets/clipboard-list-CWeDYlyO.js",
				"/assets/drafting-compass-Dw22E4wV.js",
				"/assets/factory-ElJVaJNq.js",
				"/assets/gauge-xfMrfdHr.js",
				"/assets/package-search-eDNOJp1z.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/project-detail": {
			"id": "pages/project-detail",
			"parentId": "routes/locale-layout",
			"path": "projects/:slug",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/project-detail-CfJeZflz.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/arrow-right-BXX4SLHN.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/featured-projects-DdQ4oTlS.js",
				"/assets/PageMetadata-B6LKEHzA.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/contact": {
			"id": "pages/contact",
			"parentId": "routes/locale-layout",
			"path": "contact",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/contact-CshndD1b.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/arrow-right-BXX4SLHN.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/clipboard-list-CWeDYlyO.js",
				"/assets/package-search-eDNOJp1z.js",
				"/assets/drafting-compass-Dw22E4wV.js",
				"/assets/FinalCTA-LMLbKm5y.js",
				"/assets/check-BIHn2s4T.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/loader-circle-BOC4zxaE.js",
				"/assets/StatusToast-C_PO7A1d.js",
				"/assets/contact-inquiry-repository.factory-BGCsEvI2.js",
				"/assets/PageMetadata-B6LKEHzA.js",
				"/assets/i18nInstance-xwDAy2u7.js",
				"/assets/circle-check-BSLBFjzo.js",
				"/assets/x-BseyrG55.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/products": {
			"id": "pages/products",
			"parentId": "routes/locale-layout",
			"path": "products",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/products-BpUrOyt1.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/PageMetadata-B6LKEHzA.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/search-BLHM-BkF.js",
				"/assets/package-search-eDNOJp1z.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/arrow-right-BXX4SLHN.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/use-products-DCmk7G1V.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/product-detail": {
			"id": "pages/product-detail",
			"parentId": "routes/locale-layout",
			"path": "products/:slug",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/product-detail-C7cKavrE.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/arrow-right-BXX4SLHN.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/use-products-DCmk7G1V.js",
				"/assets/check-BIHn2s4T.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/PageMetadata-B6LKEHzA.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/request-quote": {
			"id": "pages/request-quote",
			"parentId": "routes/locale-layout",
			"path": "request-quote",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/request-quote-B4te_cDA.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/StatusToast-C_PO7A1d.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/use-products-DCmk7G1V.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/x-BseyrG55.js",
				"/assets/PageMetadata-B6LKEHzA.js",
				"/assets/i18nInstance-xwDAy2u7.js",
				"/assets/circle-check-BSLBFjzo.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/track-inquiry": {
			"id": "pages/track-inquiry",
			"parentId": "routes/locale-layout",
			"path": "track-inquiry",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/track-inquiry-DzU11K1x.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/search-BLHM-BkF.js",
				"/assets/loader-circle-BOC4zxaE.js",
				"/assets/contact-inquiry-repository.factory-BGCsEvI2.js",
				"/assets/StatusToast-C_PO7A1d.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/clock-3-wuT4VOji.js",
				"/assets/file-check-corner-BRsveQIU.js",
				"/assets/i18nInstance-xwDAy2u7.js",
				"/assets/circle-check-BSLBFjzo.js",
				"/assets/x-BseyrG55.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/admin-contact-inquiry-action": {
			"id": "pages/admin-contact-inquiry-action",
			"parentId": "routes/locale-layout",
			"path": "admin/contact-inquiry-action",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/admin-contact-inquiry-action-GpR68MzF.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/circle-check-BSLBFjzo.js",
				"/assets/loader-circle-BOC4zxaE.js",
				"/assets/shield-check-DYcrxQKl.js",
				"/assets/contact-inquiry-repository.factory-BGCsEvI2.js",
				"/assets/StatusToast-C_PO7A1d.js",
				"/assets/i18nInstance-xwDAy2u7.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/x-BseyrG55.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"components/shared/SectionPlaceholder": {
			"id": "components/shared/SectionPlaceholder",
			"parentId": "routes/locale-layout",
			"path": ":section",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/SectionPlaceholder-BPFeDBWO.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/admin-login": {
			"id": "pages/admin-login",
			"parentId": "root",
			"path": "admin/login",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/admin-login-DHmjTnjo.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/eye-9sGao-Wb.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/loader-circle-BOC4zxaE.js",
				"/assets/shield-check-DYcrxQKl.js",
				"/assets/admin-auth.api-C7FxFGyA.js",
				"/assets/admin-api.client-D--5sSL0.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"layouts/admin-layout": {
			"id": "layouts/admin-layout",
			"parentId": "root",
			"path": "admin",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/admin-layout-BQbYmoLi.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/layout-dashboard-DaNka9Nl.js",
				"/assets/clipboard-list-CWeDYlyO.js",
				"/assets/message-square-text-BTDTj0Jc.js",
				"/assets/loader-circle-BOC4zxaE.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/shield-check-DYcrxQKl.js",
				"/assets/menu-DkgJXHdE.js",
				"/assets/x-BseyrG55.js",
				"/assets/admin-auth.api-C7FxFGyA.js",
				"/assets/admin-api.client-D--5sSL0.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/admin-overview": {
			"id": "pages/admin-overview",
			"parentId": "layouts/admin-layout",
			"path": "overview",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/admin-overview-DOP7i3ZB.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/clock-3-wuT4VOji.js",
				"/assets/file-check-corner-BRsveQIU.js",
				"/assets/layout-dashboard-DaNka9Nl.js",
				"/assets/shield-check-DYcrxQKl.js",
				"/assets/clipboard-list-CWeDYlyO.js",
				"/assets/message-square-text-BTDTj0Jc.js",
				"/assets/circle-check-BSLBFjzo.js",
				"/assets/admin-api.client-D--5sSL0.js",
				"/assets/admin-quote-requests.api-BLnH4QhB.js",
				"/assets/admin-contact-inquiry.api-CUUOwCAs.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/admin-quote-requests": {
			"id": "pages/admin-quote-requests",
			"parentId": "layouts/admin-layout",
			"path": "quote-requests",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/admin-quote-requests-DwwG50Vt.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/search-BLHM-BkF.js",
				"/assets/rotate-ccw-DoCDuHnT.js",
				"/assets/clipboard-list-CWeDYlyO.js",
				"/assets/loader-circle-BOC4zxaE.js",
				"/assets/x-BseyrG55.js",
				"/assets/admin-quote-requests.api-BLnH4QhB.js",
				"/assets/admin-api.client-D--5sSL0.js",
				"/assets/i18nInstance-xwDAy2u7.js",
				"/assets/createLucideIcon-C3z8PEbu.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/admin-quote-request-detail": {
			"id": "pages/admin-quote-request-detail",
			"parentId": "layouts/admin-layout",
			"path": "quote-requests/:id",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/admin-quote-request-detail-Ci-ync5i.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/arrow-right-BXX4SLHN.js",
				"/assets/clock-3-wuT4VOji.js",
				"/assets/user-round-3WeaHrpc.js",
				"/assets/loader-circle-BOC4zxaE.js",
				"/assets/createLucideIcon-C3z8PEbu.js",
				"/assets/admin-quote-requests.api-BLnH4QhB.js",
				"/assets/admin-api.client-D--5sSL0.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/admin-contact-inquiries": {
			"id": "pages/admin-contact-inquiries",
			"parentId": "layouts/admin-layout",
			"path": "contact-inquiries",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/admin-contact-inquiries-Bo1u9bvd.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/search-BLHM-BkF.js",
				"/assets/rotate-ccw-DoCDuHnT.js",
				"/assets/clipboard-list-CWeDYlyO.js",
				"/assets/loader-circle-BOC4zxaE.js",
				"/assets/x-BseyrG55.js",
				"/assets/admin-contact-inquiry.api-CUUOwCAs.js",
				"/assets/admin-api.client-D--5sSL0.js",
				"/assets/i18nInstance-xwDAy2u7.js",
				"/assets/createLucideIcon-C3z8PEbu.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/admin-contact-inquiry-detail": {
			"id": "pages/admin-contact-inquiry-detail",
			"parentId": "layouts/admin-layout",
			"path": "contact-inquiries/:id",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/admin-contact-inquiry-detail-BAKPSO9_.js",
			"imports": [
				"/assets/jsx-runtime-Dvfu4mSR.js",
				"/assets/lib-DzadjJXb.js",
				"/assets/useTranslation-B8SWeUu-.js",
				"/assets/arrow-left-nXSSQMYp.js",
				"/assets/arrow-right-BXX4SLHN.js",
				"/assets/clock-3-wuT4VOji.js",
				"/assets/user-round-3WeaHrpc.js",
				"/assets/loader-circle-BOC4zxaE.js",
				"/assets/message-square-text-BTDTj0Jc.js",
				"/assets/admin-contact-inquiry.api-CUUOwCAs.js",
				"/assets/admin-api.client-D--5sSL0.js",
				"/assets/i18nInstance-xwDAy2u7.js",
				"/assets/createLucideIcon-C3z8PEbu.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"pages/not-found": {
			"id": "pages/not-found",
			"parentId": "root",
			"path": "*",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/not-found-BCkUXYFw.js",
			"imports": ["/assets/jsx-runtime-Dvfu4mSR.js", "/assets/lib-DzadjJXb.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-a7a96956.js",
	"version": "a7a96956",
	"sri": void 0
};
// \0virtual:react-router/server-build
var assetsBuildDirectory = "build\\client";
var basename = "/";
var future = {
	"unstable_customRouteDiscovery": false,
	"unstable_enableNodeReadableStream": false,
	"unstable_optimizeDeps": false
};
var ssr = false;
var unstable_apiOnly = false;
var unstable_apiServerOrigin = void 0;
var isSpaMode = false;
var prerender = [
	"/",
	"/fa",
	"/en",
	"/fa/about",
	"/en/about",
	"/fa/industries",
	"/en/industries",
	"/fa/products",
	"/en/products",
	"/fa/products/industrial-centrifugal-pump",
	"/fa/products/industrial-gate-valve",
	"/fa/products/pressure-transmitter",
	"/fa/products/electromagnetic-flow-meter",
	"/fa/products/industrial-electric-motor",
	"/fa/products/industrial-temperature-sensor",
	"/en/products/industrial-centrifugal-pump",
	"/en/products/industrial-gate-valve",
	"/en/products/pressure-transmitter",
	"/en/products/electromagnetic-flow-meter",
	"/en/products/industrial-electric-motor",
	"/en/products/industrial-temperature-sensor",
	"/fa/projects",
	"/en/projects",
	"/fa/services",
	"/en/services",
	"/fa/contact",
	"/en/contact",
	"/fa/projects/industrial-water-system",
	"/fa/projects/flow-control-equipment-supply",
	"/fa/projects/industrial-instrumentation-package",
	"/en/projects/industrial-water-system",
	"/en/projects/flow-control-equipment-supply",
	"/en/projects/industrial-instrumentation-package",
	"/fa/request-quote",
	"/en/request-quote"
];
var routeDiscovery = { "mode": "initial" };
var publicPath = "/";
var entry = { module: entry_server_web_exports };
var routes = {
	"root": {
		id: "root",
		parentId: void 0,
		path: "",
		index: void 0,
		caseSensitive: void 0,
		module: root_exports
	},
	"routes/root-redirect": {
		id: "routes/root-redirect",
		parentId: "root",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: root_redirect_exports
	},
	"routes/locale-layout": {
		id: "routes/locale-layout",
		parentId: "root",
		path: ":locale",
		index: void 0,
		caseSensitive: void 0,
		module: locale_layout_exports
	},
	"pages/home": {
		id: "pages/home",
		parentId: "routes/locale-layout",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: home_exports
	},
	"pages/about": {
		id: "pages/about",
		parentId: "routes/locale-layout",
		path: "about",
		index: void 0,
		caseSensitive: void 0,
		module: about_exports
	},
	"pages/industries": {
		id: "pages/industries",
		parentId: "routes/locale-layout",
		path: "industries",
		index: void 0,
		caseSensitive: void 0,
		module: industries_exports
	},
	"pages/projects": {
		id: "pages/projects",
		parentId: "routes/locale-layout",
		path: "projects",
		index: void 0,
		caseSensitive: void 0,
		module: projects_exports
	},
	"pages/services": {
		id: "pages/services",
		parentId: "routes/locale-layout",
		path: "services",
		index: void 0,
		caseSensitive: void 0,
		module: services_exports
	},
	"pages/project-detail": {
		id: "pages/project-detail",
		parentId: "routes/locale-layout",
		path: "projects/:slug",
		index: void 0,
		caseSensitive: void 0,
		module: project_detail_exports
	},
	"pages/contact": {
		id: "pages/contact",
		parentId: "routes/locale-layout",
		path: "contact",
		index: void 0,
		caseSensitive: void 0,
		module: contact_exports
	},
	"pages/products": {
		id: "pages/products",
		parentId: "routes/locale-layout",
		path: "products",
		index: void 0,
		caseSensitive: void 0,
		module: products_exports
	},
	"pages/product-detail": {
		id: "pages/product-detail",
		parentId: "routes/locale-layout",
		path: "products/:slug",
		index: void 0,
		caseSensitive: void 0,
		module: product_detail_exports
	},
	"pages/request-quote": {
		id: "pages/request-quote",
		parentId: "routes/locale-layout",
		path: "request-quote",
		index: void 0,
		caseSensitive: void 0,
		module: request_quote_exports
	},
	"pages/track-inquiry": {
		id: "pages/track-inquiry",
		parentId: "routes/locale-layout",
		path: "track-inquiry",
		index: void 0,
		caseSensitive: void 0,
		module: track_inquiry_exports
	},
	"pages/admin-contact-inquiry-action": {
		id: "pages/admin-contact-inquiry-action",
		parentId: "routes/locale-layout",
		path: "admin/contact-inquiry-action",
		index: void 0,
		caseSensitive: void 0,
		module: admin_contact_inquiry_action_exports
	},
	"components/shared/SectionPlaceholder": {
		id: "components/shared/SectionPlaceholder",
		parentId: "routes/locale-layout",
		path: ":section",
		index: void 0,
		caseSensitive: void 0,
		module: SectionPlaceholder_exports
	},
	"pages/admin-login": {
		id: "pages/admin-login",
		parentId: "root",
		path: "admin/login",
		index: void 0,
		caseSensitive: void 0,
		module: admin_login_exports
	},
	"layouts/admin-layout": {
		id: "layouts/admin-layout",
		parentId: "root",
		path: "admin",
		index: void 0,
		caseSensitive: void 0,
		module: admin_layout_exports
	},
	"pages/admin-overview": {
		id: "pages/admin-overview",
		parentId: "layouts/admin-layout",
		path: "overview",
		index: void 0,
		caseSensitive: void 0,
		module: admin_overview_exports
	},
	"pages/admin-quote-requests": {
		id: "pages/admin-quote-requests",
		parentId: "layouts/admin-layout",
		path: "quote-requests",
		index: void 0,
		caseSensitive: void 0,
		module: admin_quote_requests_exports
	},
	"pages/admin-quote-request-detail": {
		id: "pages/admin-quote-request-detail",
		parentId: "layouts/admin-layout",
		path: "quote-requests/:id",
		index: void 0,
		caseSensitive: void 0,
		module: admin_quote_request_detail_exports
	},
	"pages/admin-contact-inquiries": {
		id: "pages/admin-contact-inquiries",
		parentId: "layouts/admin-layout",
		path: "contact-inquiries",
		index: void 0,
		caseSensitive: void 0,
		module: admin_contact_inquiries_exports
	},
	"pages/admin-contact-inquiry-detail": {
		id: "pages/admin-contact-inquiry-detail",
		parentId: "layouts/admin-layout",
		path: "contact-inquiries/:id",
		index: void 0,
		caseSensitive: void 0,
		module: admin_contact_inquiry_detail_exports
	},
	"pages/not-found": {
		id: "pages/not-found",
		parentId: "root",
		path: "*",
		index: void 0,
		caseSensitive: void 0,
		module: not_found_exports
	}
};
var allowedActionOrigins = false;
export { allowedActionOrigins, server_manifest_default as assets, assetsBuildDirectory, basename, entry, future, isSpaMode, prerender, publicPath, routeDiscovery, routes, ssr, unstable_apiOnly, unstable_apiServerOrigin };
