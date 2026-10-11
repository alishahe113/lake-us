import React from 'react';
import { ShieldCheck, Database, CheckCircle2, ExternalLink, ArrowRight, Layers, Clock, AlertCircle } from 'lucide-react';

interface MethodologyPageProps {
  onNavigate: (path: string) => void;
}

export const MethodologyPage: React.FC<MethodologyPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      {/* Header */}
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-10 pb-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-800/80 text-xs font-semibold text-emerald-300 mb-4 shadow-inner">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Authoritative Data Governance & Scientific Provenance</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Lake Maps Hydrologic Data & Verification Methodology
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            How Lake Maps sources, cross-references, validates, and audits bathymetric soundings, conservation pool elevations, water storage capacities, and geographic boundaries across 30,000+ public U.S. water bodies.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12 text-sm text-slate-300 leading-relaxed">

        {/* 1. Core Commitment & Zero-Fabrication Policy */}
        <section className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-base sm:text-lg">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <h2>Zero-Fabrication Policy & Audit Trail</h2>
          </div>
          <p>
            Unlike automated scraping tools or generative models that hallucinate lake statistics, Lake Maps enforces a strict <strong>Zero-Fabrication Standard</strong>. Every numerical metric published—including surface area, maximum depth, mean depth, normal pool elevation, and shoreline length—must be anchored in an official government or peer-reviewed scientific record.
          </p>
          <p>
            If a hydrographic parameter cannot be verified through official agency records, that parameter is omitted or marked as unverified rather than estimated. Each lake record maintains an immutable record identifier and a visible <strong>Last Verified</strong> timestamp reflecting the most recent quality-control audit.
          </p>
        </section>

        {/* 2. Primary Authoritative Data Repositories */}
        <section className="space-y-6">
          <div className="border-b border-slate-800 pb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Database className="w-6 h-6 text-cyan-400" />
              <span>Primary Federal & State Data Repositories</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              All physical measurements and bathymetric profiles are ingested directly from official custodians:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-base">U.S. Geological Survey (USGS)</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">Federal</span>
              </div>
              <p className="text-xs text-slate-400">
                <strong>National Hydrography Dataset (NHD / NHDPlus HR):</strong> Digital vector geographic representation of surface waters, flowlines, and lake perimeters.
              </p>
              <p className="text-xs text-slate-400">
                <strong>National Water Information System (NWIS):</strong> Real-time stage gauges, discharge rates (cfs), and elevation datum soundings.
              </p>
              <a
                href="https://waterdata.usgs.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-cyan-400 hover:underline inline-flex items-center gap-1 pt-1"
              >
                <span>USGS Water Data Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-base">U.S. Army Corps of Engineers (USACE)</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800">Federal</span>
              </div>
              <p className="text-xs text-slate-400">
                <strong>Civil Works Water Management:</strong> Operational elevation guidelines, flood control storage capacity, top-of-dam elevations, and conservation pools for major federal multi-purpose reservoirs.
              </p>
              <a
                href="https://www.usace.army.mil/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-cyan-400 hover:underline inline-flex items-center gap-1 pt-1"
              >
                <span>USACE Water Management</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-base">NOAA GLERL</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">Great Lakes</span>
              </div>
              <p className="text-xs text-slate-400">
                <strong>Great Lakes Environmental Research Laboratory:</strong> Coordinated International Great Lakes Datum (IGLD 1985), water levels, thermocline records, and whole-lake vs international border split accounting.
              </p>
              <a
                href="https://www.glerl.noaa.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-cyan-400 hover:underline inline-flex items-center gap-1 pt-1"
              >
                <span>NOAA GLERL Great Lakes Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-base">Bureau of Reclamation (USBR)</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">Western US</span>
              </div>
              <p className="text-xs text-slate-400">
                <strong>Hydromet & Reservoir Operations:</strong> Storage volumes, dead pool levels, active conservation capacity, and hourly elevation tracking for Colorado River, Columbia Basin, and Great Basin impoundments.
              </p>
              <a
                href="https://www.usbr.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-cyan-400 hover:underline inline-flex items-center gap-1 pt-1"
              >
                <span>Bureau of Reclamation Hydromet</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-base">State Wildlife & DNR Agencies</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">50 States</span>
              </div>
              <p className="text-xs text-slate-400">
                State Departments of Natural Resources, Fish & Game commissions, and environmental protection agencies provide certified public boat ramp coordinates, fish stocking records, and local watercraft speed regulations.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-base">EPA Water Quality Portal (WQP)</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800">Water Quality</span>
              </div>
              <p className="text-xs text-slate-400">
                Integrated water monitoring data sponsored by the USGS, EPA, and National Water Quality Monitoring Council for trophic state indices and Secchi disk clarity measurements.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Accounting Standards: Shared Waters & Great Lakes */}
        <section className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <Layers className="w-5 h-5 text-cyan-400" />
            <h2>Accounting Standards for Multi-State & International Waters</h2>
          </div>
          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p>
              A major point of confusion in public lake directories is the treatment of shared border waters. Lake Maps adheres to transparent accounting protocols:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              <li>
                <strong>Whole-Lake Total Area:</strong> Global rankings and total surface area reflect the complete hydrologic basin as defined by NOAA and the USGS. For international lakes (Superior, Huron, Erie, Ontario), this includes both U.S. and Canadian water area.
              </li>
              <li>
                <strong>U.S. Jurisdiction Split:</strong> On lake detail cards and comparison tables, we provide the specific U.S. water area alongside the whole-lake area. For example, Lake Superior spans 20,288,000 acres in total, with 13,184,000 acres (65%) lying within United States jurisdiction (Michigan, Minnesota, Wisconsin) and 7,104,000 acres in Ontario, Canada.
              </li>
              <li>
                <strong>Lake Michigan Exclusivity:</strong> Lake Michigan is the only Laurentian Great Lake located 100% within the United States borders, shared by Michigan, Wisconsin, Illinois, and Indiana.
              </li>
              <li>
                <strong>Lake Michigan–Huron Hydrological Connection:</strong> While traditionally indexed as two separate lakes by historical convention, Lake Michigan and Lake Huron are hydrologically a single body of water connected at the five-mile-wide, 120-foot-deep Straits of Mackinac. They share an identical surface elevation (577 ft MSL). We note both the individual basin metrics and the combined 29,056,000-acre Michigan-Huron system.
              </li>
            </ul>
          </div>
        </section>

        {/* 4. Automated QA/QC Pipeline */}
        <section className="space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Clock className="w-6 h-6 text-cyan-400" />
              <span>Algorithmic Validation & QA/QC Pipeline</span>
            </h2>
          </div>
          <p>
            Before any lake record is published to our indexable registry, it passes through our multi-stage Quality Assurance & Quality Control (QA/QC) verification pipeline:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="font-bold text-white text-sm text-cyan-400">1. Spatial Bounds Check</div>
              <p className="text-slate-400 leading-relaxed">
                Coordinates are validated against USGS 7.5-minute quadrangle maps and state administrative boundary polygons to guarantee correct county and state placement.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="font-bold text-white text-sm text-emerald-400">2. Bathymetric Sanity Check</div>
              <p className="text-slate-400 leading-relaxed">
                Maximum depth is verified to strictly exceed mean depth. Elevations are checked against USGS 3DEP LiDAR bare-earth digital elevation models.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="font-bold text-white text-sm text-purple-400">3. Human Editorial Review</div>
              <p className="text-slate-400 leading-relaxed">
                Recreational facilities, public ramp names, fish species assemblages, and access road directions undergo manual review prior to indexation.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Corrections & Contributions */}
        <section className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-cyan-400" />
              <span>Submit a Correction or Hydrological Survey</span>
            </h3>
            <p className="text-xs text-slate-400 max-w-xl">
              Are you a state hydrologist, GIS analyst, or municipal lake manager with updated bathymetric soundings or public launch updates? Our editorial team reviews official submissions promptly.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/contact/')}
            className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold shrink-0 transition-colors cursor-pointer flex items-center gap-1.5 shadow-md"
          >
            <span>Submit Data Notice</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </section>

      </div>
    </div>
  );
};
