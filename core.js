/* Independent planning aids; no legal compliance determination. */
(function(root){
'use strict';
const controls = [
 ['risk','Product cybersecurity risk assessment','Art. 13; Annex VII','Document assets, threats, impacts, applicability and mitigation decisions.'],
 ['design','Secure product design and defaults','Annex I, Part I','Record secure configuration, access controls, data protection and other applicable design requirements.'],
 ['known','Known exploitable vulnerabilities','Annex I, Part I','Review release evidence and known exploitable vulnerabilities before market placement.'],
 ['supplier','Third-party component due diligence','Art. 13','Document component review, supplier evidence and security risks.'],
 ['sbom','Machine-readable software bill of materials','Annex I, Part II(1)','Document components and vulnerabilities; maintain a machine-readable inventory covering at least direct dependencies.'],
 ['patch','Vulnerability remediation and secure updates','Annex I, Part II','Document triage, patching, secure distribution and relevant user communication.'],
 ['testing','Security tests and review','Annex I, Part II','Record regular security testing, findings, remediation and verification.'],
 ['disclosure','Coordinated vulnerability disclosure','Art. 13; Annex I, Part II','Create a disclosure policy and a monitored security contact.'],
 ['support','Defined product support period','Art. 13','Justify expected use and support duration; generally at least five years, or expected use if shorter; verify applicable rules.'],
 ['report','Article 14 reporting process','Art. 14; Art. 16','Assign owners, rehearse 24/72-hour notifications and final-report workflows through the official platform.'],
 ['user','User information and instructions','Annex II; Art. 13','Provide secure-use instructions, identification, support end date and applicable contact information.'],
 ['class','Conformity assessment route','Art. 32; Annexes III–IV','Review product classification and applicable assessment route, including current technical category definitions.'],
 ['technical','Technical documentation','Art. 31; Annex VII','Assemble product description, design evidence, risk assessment, test reports and vulnerability handling evidence.'],
 ['declaration','Declaration of conformity and CE marking','Arts. 28–30; Annexes V–VI','After successful applicable conformity assessment, prepare the required declaration and marking.']
];
function parseUTC(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s)) throw Error('Enter a valid UTC date and time.');const d=new Date(s+':00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,16)!==s)throw Error('Invalid calendar date or time.');return d;}
function addMonth(d){const next=new Date(d);const day=next.getUTCDate();next.setUTCDate(1);next.setUTCMonth(next.getUTCMonth()+1);const last=new Date(next);last.setUTCMonth(last.getUTCMonth()+1);last.setUTCDate(0);next.setUTCDate(Math.min(day,last.getUTCDate()));return next;}
function deadlines(type,awareness,anchor){if(!['vulnerability','incident'].includes(type))throw Error('Choose a supported event type.');const a=parseUTC(awareness),b=anchor?parseUTC(anchor):null;if(b&&b<a)throw Error('Anchor time precedes awareness; verify facts and seek advice instead of relying on this planner.');const hours=h=>new Date(a.getTime()+h*3600000).toISOString();return {earlyWarning:hours(24),notification:hours(72),finalReport:b?(type==='vulnerability'?new Date(b.getTime()+14*86400000):addMonth(b)).toISOString():null};}
function scope(role,market,connected,excluded){if(role==='steward')return 'Review Article 24 steward duties separately, including reporting from 11 December 2027. The manufacturer checklist is not a steward assessment.';if(excluded==='yes')return 'A potential exclusion needs specialist review under Article 2 and relevant sector rules.';if(market==='no'||connected==='no')return 'Potentially outside ordinary product scope; verify the definitions, commercial activity, remote processing and any steward duties.';if(role==='importer'||role==='distributor')return 'Review the specific importer or distributor duties under Article 19 or 20; the manufacturer checklist alone is insufficient.';if(role==='manufacturer'&&market==='yes'&&connected==='yes'&&excluded==='no')return 'Potential manufacturer obligations identified. Review classification, transitional rules and applicable requirements before relying on this checklist.';return 'Scope is unresolved. Review the EU market, commercial activity, product definitions, operator role and exclusions.';}
const api={controls,deadlines,scope,parseUTC,addMonth};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CRA=api;
})(typeof globalThis!=='undefined'?globalThis:this);
