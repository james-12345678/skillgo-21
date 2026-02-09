import { useState, useMemo, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Briefcase, Target, Clock, Trophy, Lightbulb, Mail, Calendar, Search, GraduationCap } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { apiFetch } from "@/lib/api";
import { toast } from "@/hooks/use-toast";

interface Education {
  id: string;
  educationId: string;
  educationLevel: string | number;
  startDate: string;
  endDate: string;
  description: string;
}

interface WorkExperience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface EnumOption {
  id: string;
  name: string;
}

const Portfolio = () => {
  const { user } = useAuth();
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [searchYear, setSearchYear] = useState("");
  const [currentTab, setCurrentTab] = useState("projects");

  // Education & Experience State
  const [educations, setEducations] = useState<Education[]>([]);
  const [educationLevels, setEducationLevels] = useState<EnumOption[]>([]);
  const [experiences, setExperiences] = useState<WorkExperience[]>([]);
  const [loadingEdu, setLoadingEdu] = useState(true);
  const [loadingExp, setLoadingExp] = useState(true);

  // Fetch Education Data
  useEffect(() => {
    const fetchEducationData = async () => {
      try {
        setLoadingEdu(true);
        // 1. Fetch Levels
        const levelsRes = await apiFetch("/api/enums/all-enums");
        if (levelsRes.ok) {
          const levelsData = await levelsRes.json();
          let items: any[] = [];
          if (Array.isArray(levelsData)) items = levelsData;
          else if (levelsData?.EducationLevel) items = levelsData.EducationLevel;
          else if (levelsData?.data?.EducationLevel) items = levelsData.data.EducationLevel;

          const transformedLevels = items.map((item: any) => ({
            id: String(item.key || item.id),
            name: item.value || item.name,
          }));
          setEducationLevels(transformedLevels);
        }

        // 2. Fetch Education List
        const listRes = await apiFetch("/api/Users/education/all-education");
        if (listRes.ok) {
          const data = await listRes.json();
          const items = Array.isArray(data) ? data : data.data || [];

          const fullEducations = await Promise.all(
            items.map(async (item: any) => {
              const eduId = item.id || item.educationId || item.educationLevelId;
              try {
                const res = await apiFetch(`/api/Users/education/${eduId}`);
                if (res.ok) {
                  const fullRecord = await res.json();
                  return { ...fullRecord, id: eduId, educationId: eduId };
                }
                return { ...item, id: eduId, educationId: eduId };
              } catch {
                return { ...item, id: eduId, educationId: eduId };
              }
            })
          );
          setEducations(fullEducations);
        }
      } catch (error) {
        console.error("Error fetching education:", error);
      } finally {
        setLoadingEdu(false);
      }
    };

    fetchEducationData();
  }, []);

  // Fetch Experience Data
  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        setLoadingExp(true);
        const res = await apiFetch("/api/Users/workExperience/all-work-experiences");
        if (res.ok) {
          const data = await res.json();
          const items = Array.isArray(data) ? data : data.data || [];
          const itemsWithIds = items.map((item: any) => ({
            ...item,
            id: item.id || item.workExperienceId || item.experienceId,
          }));
          setExperiences(itemsWithIds);
        }
      } catch (error) {
        console.error("Error fetching experiences:", error);
      } finally {
        setLoadingExp(false);
      }
    };

    fetchExperiences();
  }, []);

  const projects = useMemo(() => [
    {
      id: 1,
      title: "1: Growth Accelerator Phase I",
      year: "2024",
      description: "Market Entry & Scale",
      thoughtProcess: "Segment Analysis: Identified that \"Executive Mentors\" value time-efficiency. Logic: Prioritized \"Low-Friction\" messaging. Synthesis: Combined competitor data for \"Verification & Trust\" angle.",
      goal: "Establish brand authority for Skillgo among executive-level mentors.",
      duration: "8 Weeks",
      attainedResults: "Developed a full multi-channel marketing campaign, including a high-conversion landing page, 12 targeted LinkedIn ad sets, and an automated email nurture sequence for 100+ mentor prospects."
    },
    {
      id: 2,
      title: "2: Curriculum Integrity Initiative",
      year: "2024",
      description: "Strategic Content Framework",
      thoughtProcess: "Gap Detection: Found lack of \"Success Metrics\". Architectural Reasoning: Structured blueprints using \"Scaffolding\" method. Risk Mitigation: Cross-referenced with Neural Pattern Matching.",
      goal: "Standardize educational quality across 10 different technical domains.",
      duration: "5 Weeks",
      attainedResults: "Produced a comprehensive Mentor Playbook and 50+ modular \"Learning Blueprints\" that allow mentors to launch new courses in under 48 hours."
    },
    {
      id: 3,
      title: "3: The \"Active Learner\" Campaign",
      year: "2023",
      description: "User Engagement & Retention",
      thoughtProcess: "Behavioral Audit: Identified engagement drops. Strategic Pivot: Designed \"Contextual Prompt\" system. Inference: \"Quality of Interaction\" > \"Frequency\".",
      goal: "Increase student-to-mentor interaction rates by 25%.",
      duration: "4 Weeks",
      attainedResults: "Engineered an automated engagement ecosystem featuring personalized \"Trigger Alerts\" for mentors and interactive weekly progress reports for students."
    }
  ], []);

  const filteredProjects = useMemo(() => {
    if (!searchYear) return projects;
    return projects.filter(p => p.year.includes(searchYear));
  }, [projects, searchYear]);

  const selectedProject = filteredProjects.find(p => p.id === selectedProjectId);

  const toggleProject = (projectId: number) => {
    setSelectedProjectId(selectedProjectId === projectId ? null : projectId);
  };

  return (
    <div className="space-y-2 animate-in fade-in duration-500 font-poppins">
      <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
        <div className="space-y-2">
          {/* Filter and Project List Area */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-4">
            <div className="flex flex-col md:flex-row md:items-center gap-6 w-full">
              <div
                className="flex items-center gap-2 cursor-pointer group shrink-0"
                onClick={() => setCurrentTab("projects")}
              >
                <Briefcase className={`h-6 w-6 transition-colors ${currentTab === "projects" ? "text-logo-teal" : "text-slate-400 group-hover:text-logo-teal"}`} />
                <h2 className={`text-2xl font-bold transition-colors font-poppins ${currentTab === "projects" ? "text-slate-900" : "text-slate-500 group-hover:text-slate-900"}`}>
                  My Projects
                </h2>
              </div>

              <div className="flex-1 flex justify-center">
                <TabsList className="bg-slate-50/50 p-1 border border-slate-100 rounded-xl h-12 gap-4">
                  <TabsTrigger
                    value="education"
                    className="text-lg font-bold data-[state=active]:bg-white data-[state=active]:text-logo-teal data-[state=active]:shadow-sm rounded-lg transition-all h-10 px-6"
                  >
                    My Education
                  </TabsTrigger>
                  <TabsTrigger
                    value="experience"
                    className="text-lg font-bold data-[state=active]:bg-white data-[state=active]:text-logo-teal data-[state=active]:shadow-sm rounded-lg transition-all h-10 px-6"
                  >
                    My Experience
                  </TabsTrigger>
                </TabsList>
              </div>

              <div className="w-full md:w-48 shrink-0">
                {currentTab === "projects" && (
                  <div className="relative animate-in fade-in duration-300">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      type="text"
                      placeholder="Filter by year..."
                      value={searchYear}
                      onChange={(e) => setSearchYear(e.target.value)}
                      className="pl-10 h-10 text-sm border-slate-200 focus:ring-logo-teal focus:border-logo-teal rounded-xl bg-slate-50/50 font-medium font-poppins"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          <TabsContent value="projects" className="mt-0 space-y-4 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 gap-4 max-w-3xl">
              {filteredProjects.length > 0 &&
                filteredProjects.map((project) => (
                  <Card key={project.id} className="border-slate-100 shadow-sm overflow-hidden transition-all duration-300 font-poppins">
                    <CardHeader className="bg-slate-50/30 border-b border-slate-50 py-3 px-5 flex flex-row items-center justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-base font-normal text-slate-900 leading-tight font-poppins">
                          {project.title}
                        </CardTitle>
                        <p className="text-xs font-medium text-logo-teal italic font-poppins">
                          "{project.description}"
                        </p>
                      </div>
                      <button
                        onClick={() => toggleProject(project.id)}
                        className="text-xs font-bold text-logo-teal hover:text-logo-teal/80 transition-colors px-3 py-1.5 rounded-lg border border-logo-teal/20 hover:bg-logo-teal/5"
                      >
                        {selectedProjectId === project.id ? "Hide Details" : "Dig deeper"}
                      </button>
                    </CardHeader>

                    {selectedProjectId === project.id && (
                      <CardContent className="p-0 animate-in slide-in-from-top-2 duration-300">
                        <div className="divide-y divide-slate-50">
                          {/* Goal Row */}
                          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                            <div className="py-2.5 pl-5 pr-2 bg-slate-50/20 md:border-r border-slate-50 h-full flex items-center md:col-span-3">
                              <div className="flex items-center gap-1.5 text-slate-900">
                                <Target className="h-3.5 w-3.5 text-amber-600" />
                                <span className="text-xs font-bold text-slate-900 font-poppins">Goal</span>
                              </div>
                            </div>
                            <div className="py-2.5 pl-3 pr-5 md:col-span-9">
                              <p className="text-xs text-slate-800 font-normal leading-relaxed font-poppins">
                                {project.goal}
                              </p>
                            </div>
                          </div>

                          {/* Duration Row */}
                          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                            <div className="py-2.5 pl-5 pr-2 bg-slate-50/20 md:border-r border-slate-50 h-full flex items-center md:col-span-3">
                              <div className="flex items-center gap-1.5 text-slate-900">
                                <Clock className="h-3.5 w-3.5 text-logo-teal" />
                                <span className="text-xs font-bold text-slate-900 font-poppins">Duration</span>
                              </div>
                            </div>
                            <div className="py-2.5 pl-3 pr-5 md:col-span-9">
                              <p className="text-xs text-slate-800 font-normal leading-relaxed font-poppins">
                                {project.duration}
                              </p>
                            </div>
                          </div>

                          {/* Results and Thought Process Row - Side by Side */}
                          <div className="grid grid-cols-1 md:grid-cols-2">
                            <div className="flex flex-col border-b md:border-b-0 md:border-r border-slate-50 h-full">
                              <div className="py-2 px-5 bg-slate-50/20 border-b border-slate-50">
                                <div className="flex items-center gap-1.5 text-slate-900">
                                  <Trophy className="h-3.5 w-3.5 text-amber-600" />
                                  <span className="text-xs font-bold text-slate-900 font-poppins">Results</span>
                                </div>
                              </div>
                              <div className="py-3 px-5 flex-1">
                                <p className="text-xs text-slate-800 leading-loose font-normal font-poppins">
                                  {project.attainedResults}
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col h-full">
                              <div className="py-2 px-5 bg-slate-50/20 border-b border-slate-50">
                                <div className="flex items-center gap-1.5 text-slate-900">
                                  <Lightbulb className="h-3.5 w-3.5 text-logo-teal" />
                                  <span className="text-xs font-bold text-slate-900 font-poppins">Thought Process</span>
                                </div>
                              </div>
                              <div className="py-3 px-5 flex-1">
                                <p className="text-xs text-slate-800 leading-loose font-normal font-poppins">
                                  {project.thoughtProcess}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                ))
              }
            </div>
          </TabsContent>

          <TabsContent value="education" className="mt-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {loadingEdu ? (
              <div className="flex justify-center py-12">
                <div className="w-6 h-6 border-2 border-logo-teal border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : educations.length === 0 ? (
              <p className="text-sm text-slate-400 italic text-center py-8">No education records found.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {educations.map((edu) => {
                  const levelName = educationLevels.find(l => String(l.id) === String(edu.educationLevel))?.name || "Education Level";
                  return (
                    <Card key={edu.id} className="border-slate-100 shadow-sm hover:border-slate-200 transition-colors">
                      <CardHeader className="pb-2 pt-4 px-4">
                        <CardTitle className="text-sm font-bold text-slate-900">{levelName}</CardTitle>
                        <div className="flex items-center text-[10px] font-bold text-logo-teal uppercase tracking-wider">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(edu.startDate).getFullYear()} — {new Date(edu.endDate).getFullYear()}
                        </div>
                      </CardHeader>
                      <CardContent className="px-4 pb-4">
                        <p className="text-xs text-slate-600 leading-relaxed">{edu.description}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="experience" className="mt-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {loadingExp ? (
              <div className="flex justify-center py-12">
                <div className="w-6 h-6 border-2 border-logo-teal border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : experiences.length === 0 ? (
              <p className="text-sm text-slate-400 italic text-center py-8">No experience records found.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {experiences.map((exp) => (
                  <Card key={exp.id} className="border-slate-100 shadow-sm hover:border-slate-200 transition-colors">
                    <CardHeader className="pb-2 pt-4 px-4">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-sm font-bold text-slate-900">{exp.role}</CardTitle>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
                          {exp.startDate ? new Date(exp.startDate).getFullYear() : ""} — {exp.endDate ? new Date(exp.endDate).getFullYear() : ""}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-logo-teal">{exp.company}</p>
                    </CardHeader>
                    <CardContent className="px-4 pb-4">
                      <p className="text-xs text-slate-600 leading-relaxed">{exp.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default Portfolio;
