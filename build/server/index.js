import { Link, Links, Meta, NavLink, Navigate, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, UNSAFE_withHydrateFallbackProps, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import { isbot } from "isbot";
import { renderToReadableStream } from "react-dom/server";
import { jsx, jsxs } from "react/jsx-runtime";
import i18n from "i18next";
import { initReactI18next, useTranslation } from "react-i18next";
import { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, ArrowLeft, ArrowRight, Check, CheckCircle2, ClipboardCheck, ClipboardList, DraftingCompass, Droplets, Factory, FileDown, Flame, FlaskConical, Gauge, GitBranch, Menu, PackageSearch, Paperclip, Search, Settings2, Truck, X, Zap } from "lucide-react";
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
// src/i18n/config.ts
i18n.use(initReactI18next).init({
	resources: {
		en: { common: {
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
			about: { "title": "About Us" },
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
		} },
		fa: { common: {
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
			about: { "title": "درباره ما" },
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
		} }
	},
	lng: "fa",
	fallbackLng: "en",
	supportedLngs: ["en", "fa"],
	defaultNS: "common",
	ns: ["common"],
	interpolation: { escapeValue: false }
});
// src/root.tsx
var root_exports = /* @__PURE__ */ __exportAll({
	HydrateFallback: () => HydrateFallback,
	Layout: () => Layout,
	default: () => root_default
});
function Layout({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "fa",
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
		lang: "fa",
		dir: "rtl",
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
// src/components/home/CoreServices.tsx
var serviceItems = [
	{
		number: "01",
		titleKey: "servicesList.equipmentSupply",
		descriptionKey: "coreServices.items.equipmentSupply.description",
		image: "/images/services/industrial-equipment-supply.jpeg",
		Icon: Settings2,
		gridClass: "lg:col-span-2"
	},
	{
		number: "02",
		titleKey: "servicesList.instrumentation",
		descriptionKey: "coreServices.items.instrumentation.description",
		image: "/images/services/instrumentation-control.jpg",
		Icon: Gauge,
		gridClass: "lg:col-span-2"
	},
	{
		number: "03",
		titleKey: "servicesList.engineering",
		descriptionKey: "coreServices.items.engineering.description",
		image: "/images/services/engineering-solutions.jpg",
		Icon: DraftingCompass,
		gridClass: "lg:col-span-2"
	},
	{
		number: "04",
		titleKey: "servicesList.procurement",
		descriptionKey: "coreServices.items.procurement.description",
		image: "/images/services/procurement-services.jpg",
		Icon: PackageSearch,
		gridClass: "lg:col-span-3"
	},
	{
		number: "05",
		titleKey: "servicesList.projectSupport",
		descriptionKey: "coreServices.items.projectSupport.description",
		image: "/images/services/industrial-project-support.jpg",
		Icon: Factory,
		gridClass: "lg:col-span-3"
	}
];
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
				children: serviceItems.map((item) => {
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
					}, item.number);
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
function IndustriesWeServe() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "industries-title",
		className: "\r\n        bg-brand-off-white\r\n        py-20\r\n        sm:py-24\r\n        lg:py-28\r\n      ",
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
							}), /* @__PURE__ */ jsx("div", {
								className: "mt-auto pt-7",
								children: /* @__PURE__ */ jsxs(Link, {
									to: `/${currentLocale}/industries`,
									"aria-label": `${t("industries.explore")}: ${t(item.titleKey)}`,
									className: "\r\n                        group/link\r\n                        inline-flex items-center gap-2\r\n                        text-sm font-semibold\r\n                        text-brand-blue\r\n                        transition-colors\r\n                        hover:text-brand-copper\r\n                        focus-visible:outline-2\r\n                        focus-visible:outline-offset-4\r\n                        focus-visible:outline-brand-copper\r\n                      ",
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
var dataMode$1 = "api";
function createProductRepository() {
	switch (dataMode$1) {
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
function FeaturedProjects({ showViewAll = true }) {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	const DirectionArrow = currentLocale === "fa" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ jsx("section", {
		"aria-labelledby": "featured-projects-title",
		className: "\r\n        bg-brand-off-white\r\n        py-20\r\n        sm:py-24\r\n        lg:py-28\r\n      ",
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
								children: t("featuredProjects.eyebrow")
							})]
						}),
						/* @__PURE__ */ jsx("h2", {
							id: "featured-projects-title",
							className: "\r\n                mt-6\r\n                text-3xl font-bold leading-[1.5]\r\n                text-brand-navy\r\n                sm:text-4xl sm:leading-[1.4]\r\n                lg:text-5xl lg:leading-[1.3]\r\n              ",
							children: t("featuredProjects.title")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-5 max-w-2xl\r\n              text-base leading-8\r\n              text-brand-graphite\r\n              sm:text-lg sm:leading-9\r\n            ",
							children: t("featuredProjects.description")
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
function OurApproach() {
	const { locale } = useParams();
	const currentLocale = locale === "en" ? "en" : "fa";
	const { t } = useTranslation("common", { lng: currentLocale });
	return /* @__PURE__ */ jsx("section", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		"aria-labelledby": "our-approach-title",
		className: "\r\n        bg-white\r\n        py-20\r\n        sm:py-24\r\n        lg:py-28\r\n      ",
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
				children: [
					/* @__PURE__ */ jsx("div", {
						"aria-hidden": "true",
						className: "\r\n      absolute start-[27px]\r\n      top-7 bottom-7\r\n      w-px\r\n      bg-brand-light-gray\r\n      md:hidden\r\n    "
					}),
					/* @__PURE__ */ jsx("div", {
						"aria-hidden": "true",
						className: "\r\n      absolute start-[12.5%] end-[12.5%]\r\n      top-7\r\n      hidden h-px\r\n      bg-brand-light-gray\r\n      md:block\r\n    "
					}),
					/* @__PURE__ */ jsx("ol", {
						"aria-label": t("ourApproach.stepsLabel"),
						className: "\r\n      relative grid grid-cols-1\r\n      gap-9\r\n      md:grid-cols-4 md:gap-6\r\n    ",
						children: approachSteps.map((step) => {
							const Icon = approachIcons[step.icon];
							return /* @__PURE__ */ jsx("li", {
								className: "\r\n            relative z-10\r\n            min-w-0\r\n          ",
								children: /* @__PURE__ */ jsxs("div", {
									className: "\r\n              flex items-start gap-4\r\n              md:flex-col\r\n              md:items-center\r\n              md:gap-5\r\n              md:text-center\r\n            ",
									children: [/* @__PURE__ */ jsx("div", {
										className: "\r\n                relative z-10\r\n                grid size-14 shrink-0\r\n                place-items-center\r\n                rounded-full\r\n                border-4 border-white\r\n                bg-brand-navy\r\n                text-brand-copper\r\n                shadow-sm\r\n              ",
										children: /* @__PURE__ */ jsx(Icon, {
											size: 23,
											strokeWidth: 1.7,
											"aria-hidden": "true"
										})
									}), /* @__PURE__ */ jsxs("div", {
										className: "\r\n                min-w-0 flex-1\r\n                pt-1\r\n                md:flex-none\r\n                md:pt-0\r\n              ",
										children: [
											/* @__PURE__ */ jsx("p", {
												dir: "ltr",
												className: "\r\n                  text-xs font-bold\r\n                  tracking-widest\r\n                  text-brand-copper\r\n                ",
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
					})
				]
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
// src/pages/home.tsx
var home_exports = /* @__PURE__ */ __exportAll({ default: () => home_default });
var home_default = UNSAFE_withComponentProps(function HomePage() {
	return /* @__PURE__ */ jsxs("main", { children: [
		/* @__PURE__ */ jsx(HeroSection, {}),
		/* @__PURE__ */ jsx(CompanyIntroduction, {}),
		/* @__PURE__ */ jsx(CoreServices, {}),
		/* @__PURE__ */ jsx(IndustriesWeServe, {}),
		/* @__PURE__ */ jsx(FeaturedProducts, {}),
		/* @__PURE__ */ jsx(FeaturedProjects, {}),
		/* @__PURE__ */ jsx(OurApproach, {}),
		/* @__PURE__ */ jsx(FinalCTA, {})
	] });
});
// src/pages/about.tsx
var about_exports = /* @__PURE__ */ __exportAll({ default: () => about_default });
var about_default = UNSAFE_withComponentProps(function AboutPage() {
	const { locale } = useParams();
	const { t } = useTranslation("common", { lng: locale === "fa" ? "fa" : "en" });
	return /* @__PURE__ */ jsx("main", {
		className: "flex min-h-screen items-center justify-center bg-brand-off-white",
		children: /* @__PURE__ */ jsx("h1", {
			className: "text-4xl font-bold text-brand-navy",
			children: t("about.title")
		})
	});
});
// src/pages/projects.tsx
var projects_exports = /* @__PURE__ */ __exportAll({ default: () => projects_default });
var projects_default = UNSAFE_withComponentProps(function ProjectsPage() {
	return /* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(FeaturedProjects, { showViewAll: false }) });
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
	return /* @__PURE__ */ jsx("main", {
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
								children: t(project.industryKey)
							})]
						}),
						/* @__PURE__ */ jsx("h1", {
							className: "\r\n              mt-6\r\n              text-3xl font-bold leading-[1.5]\r\n              text-brand-navy\r\n              sm:text-4xl sm:leading-[1.4]\r\n              lg:text-5xl lg:leading-[1.3]\r\n            ",
							children: t(project.titleKey)
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "\r\n              mt-9 text-xl font-bold\r\n              text-brand-navy\r\n            ",
							children: t("projectDetail.overview")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "\r\n              mt-4 max-w-2xl\r\n              text-base leading-8\r\n              text-brand-graphite\r\n            ",
							children: t(project.overviewKey)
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
	});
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
		className: "\r\n        bg-brand-off-white\r\n        py-16\r\n        sm:py-20\r\n        lg:py-24\r\n      ",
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
							tabIndex: -1,
							"aria-hidden": "true",
							className: "\r\n                    relative block\r\n                    aspect-[4/3]\r\n                    overflow-hidden\r\n                    bg-white\r\n                  ",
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
	return /* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(ProductCatalog, {}) });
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
							className: "\r\n                px-5 py-4\r\n                text-start text-sm font-semibold\r\n              ",
							children: parameterLabel
						}), /* @__PURE__ */ jsx("th", {
							className: "\r\n                px-5 py-4\r\n                text-start text-sm font-semibold\r\n              ",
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
		className: "\r\n        border-t border-brand-light-gray\r\n        pt-10 sm:pt-12\r\n      ",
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
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "\r\n              text-lg font-bold\r\n              text-brand-navy\r\n            ",
					children: title
				}), /* @__PURE__ */ jsx("p", {
					className: "\r\n              mt-1 text-xs\r\n              text-brand-graphite\r\n            ",
					children: fileName
				})] })]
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
		className: "\r\n        relative isolate\r\n        overflow-hidden\r\n        rounded-2xl\r\n        bg-brand-navy\r\n        px-6 py-10\r\n        sm:px-10 sm:py-12\r\n      ",
		children: /* @__PURE__ */ jsxs("div", {
			className: "\r\n        relative z-10\r\n        flex flex-col\r\n        gap-6\r\n        sm:flex-row\r\n        sm:items-center\r\n        sm:justify-between\r\n      ",
			children: [/* @__PURE__ */ jsx("h2", {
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
	const categoryLabel = t(`featuredProducts.categories.${product.category}`);
	const features = (product.featureKeys ?? []).map((key) => t(key));
	const specifications = (product.specifications ?? []).map((specification) => ({
		label: t(specification.labelKey),
		value: specification.value
	}));
	const catalog = product.catalog?.[currentLocale];
	const quoteHref = `/${currentLocale}/request-quote?product=${encodeURIComponent(product.slug)}`;
	return /* @__PURE__ */ jsx("main", {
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
					title: t(product.titleKey),
					category: categoryLabel,
					description: t(product.descriptionKey),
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
	});
});
// src/components/request-quote/QuoteHero.tsx
function QuoteHero({ eyebrow, title, description }) {
	return /* @__PURE__ */ jsx("section", {
		className: "\r\n  border-b border-brand-light-gray\r\n  bg-brand-navy\r\n  pt-24 pb-16\r\n  sm:pt-28 sm:pb-20\r\n  lg:pt-34 lg:pb-24\r\n",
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
// src/components/request-quote/QuoteToast.tsx
function QuoteToast({ type, title, message, closeLabel, onClose }) {
	const isError = type === "error";
	return /* @__PURE__ */ jsxs("div", {
		role: isError ? "alert" : "status",
		"aria-live": isError ? "assertive" : "polite",
		className: "\r\n        arta-quote-toast\r\n        fixed end-4 top-24 sm:top-28\r\n        z-[100]\r\n        w-[calc(100%-2rem)]\r\n        max-w-md\r\n        overflow-hidden\r\n        rounded-2xl\r\n        border border-brand-light-gray\r\n        bg-white\r\n        shadow-[0_12px_40px_rgba(18,43,67,0.16)]\r\n      ",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-start gap-3 p-4 sm:p-5",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: `
            flex size-11 shrink-0
            items-center justify-center
            rounded-xl
            ${isError ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"}
          `,
					children: isError ? /* @__PURE__ */ jsx(AlertCircle, {
						size: 23,
						"aria-hidden": "true"
					}) : /* @__PURE__ */ jsx(CheckCircle2, {
						size: 23,
						"aria-hidden": "true"
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ jsx("h3", {
						className: `
              text-sm font-bold
              ${isError ? "text-red-700" : "text-emerald-700"}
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
            arta-quote-toast-progress
            h-full w-full
            ${isError ? "bg-red-500" : "bg-emerald-500"}
          ` })
		})]
	});
}
// src/components/request-quote/ProductRequirements.tsx
function ProductRequirements({ locale, values, onFieldChange }) {
	const { t } = useTranslation("common", { lng: locale === "en" ? "en" : "fa" });
	const { products } = useProducts(featuredProducts);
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
function TechnicalRequirements({ locale, values, attachment, onFieldChange, onAttachmentChange }) {
	const { t } = useTranslation("common", { lng: locale === "en" ? "en" : "fa" });
	const fileInputRef = useRef(null);
	const [fileError, setFileError] = useState("");
	function handleFileChange(event) {
		const selectedFile = event.currentTarget.files?.[0];
		if (!selectedFile) return;
		const extension = selectedFile.name.split(".").pop()?.toLowerCase() ?? "";
		if (!allowedExtensions.includes(extension)) {
			setFileError(t("quotePage.invalidFileType"));
			onAttachmentChange(null);
			event.currentTarget.value = "";
			return;
		}
		if (selectedFile.size > MAX_FILE_SIZE) {
			setFileError(t("quotePage.fileTooLarge"));
			onAttachmentChange(null);
			event.currentTarget.value = "";
			return;
		}
		setFileError("");
		onAttachmentChange(selectedFile);
	}
	function handleRemoveFile() {
		onAttachmentChange(null);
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
				fileError && /* @__PURE__ */ jsx("p", {
					role: "alert",
					className: "mt-3 text-sm text-red-600",
					children: fileError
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
		children: [toast && /* @__PURE__ */ jsx(QuoteToast, {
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
								onAttachmentChange: handleAttachmentChange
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
	return /* @__PURE__ */ jsxs("main", {
		dir: currentLocale === "fa" ? "rtl" : "ltr",
		children: [/* @__PURE__ */ jsx(QuoteHero, {
			eyebrow: t("quotePage.eyebrow"),
			title: t("quotePage.title"),
			description: t("quotePage.description")
		}), /* @__PURE__ */ jsx(QuoteForm, { locale: currentLocale })]
	});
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
		"module": "/assets/entry.client-xoLE0GWg.js",
		"imports": ["/assets/jsx-runtime-Bh5mhta-.js"],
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
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/root-Cbe3dOfK.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/lib-G00gnKNJ.js",
				"/assets/i18nInstance-xwDAy2u7.js"
			],
			"css": ["/assets/root-BnY795_Y.css"],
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
			"module": "/assets/root-redirect-OVVRFo_l.js",
			"imports": ["/assets/jsx-runtime-Bh5mhta-.js"],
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
			"module": "/assets/locale-layout-CJVXMIxr.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/lib-G00gnKNJ.js",
				"/assets/createLucideIcon-B2-RatoQ.js",
				"/assets/x-Tsp8e8AK.js",
				"/assets/useTranslation-CPZWpSOI.js",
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
			"module": "/assets/home-CLj9FS-3.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/lib-G00gnKNJ.js",
				"/assets/arrow-right-CjYOrw19.js",
				"/assets/createLucideIcon-B2-RatoQ.js",
				"/assets/package-search-CORANEx0.js",
				"/assets/useTranslation-CPZWpSOI.js",
				"/assets/FeaturedProjects-BCHeIfAa.js",
				"/assets/use-products-CDMDgxpz.js",
				"/assets/i18nInstance-xwDAy2u7.js",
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
			"module": "/assets/about-CrpsvaSQ.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/useTranslation-CPZWpSOI.js",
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
			"module": "/assets/projects-X0LqFdVF.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/FeaturedProjects-BCHeIfAa.js",
				"/assets/lib-G00gnKNJ.js",
				"/assets/arrow-right-CjYOrw19.js",
				"/assets/createLucideIcon-B2-RatoQ.js",
				"/assets/useTranslation-CPZWpSOI.js",
				"/assets/featured-projects-DdQ4oTlS.js",
				"/assets/i18nInstance-xwDAy2u7.js"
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
			"module": "/assets/project-detail-CHepd1mh.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/lib-G00gnKNJ.js",
				"/assets/arrow-right-CjYOrw19.js",
				"/assets/useTranslation-CPZWpSOI.js",
				"/assets/featured-projects-DdQ4oTlS.js",
				"/assets/createLucideIcon-B2-RatoQ.js",
				"/assets/i18nInstance-xwDAy2u7.js"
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
			"module": "/assets/products-BIozj20b.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/lib-G00gnKNJ.js",
				"/assets/createLucideIcon-B2-RatoQ.js",
				"/assets/package-search-CORANEx0.js",
				"/assets/arrow-right-CjYOrw19.js",
				"/assets/useTranslation-CPZWpSOI.js",
				"/assets/use-products-CDMDgxpz.js",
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
			"module": "/assets/product-detail-ChPcwaO9.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/lib-G00gnKNJ.js",
				"/assets/arrow-right-CjYOrw19.js",
				"/assets/useTranslation-CPZWpSOI.js",
				"/assets/use-products-CDMDgxpz.js",
				"/assets/createLucideIcon-B2-RatoQ.js",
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
			"module": "/assets/request-quote-CLjCwr_m.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/useTranslation-CPZWpSOI.js",
				"/assets/createLucideIcon-B2-RatoQ.js",
				"/assets/x-Tsp8e8AK.js",
				"/assets/lib-G00gnKNJ.js",
				"/assets/use-products-CDMDgxpz.js",
				"/assets/i18nInstance-xwDAy2u7.js"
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
			"module": "/assets/SectionPlaceholder-eQSSHVOd.js",
			"imports": [
				"/assets/jsx-runtime-Bh5mhta-.js",
				"/assets/lib-G00gnKNJ.js",
				"/assets/useTranslation-CPZWpSOI.js",
				"/assets/i18nInstance-xwDAy2u7.js"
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
			"module": "/assets/not-found-9h1S2UBJ.js",
			"imports": ["/assets/jsx-runtime-Bh5mhta-.js", "/assets/lib-G00gnKNJ.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-05b504cf.js",
	"version": "05b504cf",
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
	"pages/projects": {
		id: "pages/projects",
		parentId: "routes/locale-layout",
		path: "projects",
		index: void 0,
		caseSensitive: void 0,
		module: projects_exports
	},
	"pages/project-detail": {
		id: "pages/project-detail",
		parentId: "routes/locale-layout",
		path: "projects/:slug",
		index: void 0,
		caseSensitive: void 0,
		module: project_detail_exports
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
	"components/shared/SectionPlaceholder": {
		id: "components/shared/SectionPlaceholder",
		parentId: "routes/locale-layout",
		path: ":section",
		index: void 0,
		caseSensitive: void 0,
		module: SectionPlaceholder_exports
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
