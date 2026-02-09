import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

const Projects = () => {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Projects</h1>

      <Tabs defaultValue="assigned" className="w-full">
        <TabsList className="bg-slate-50 p-1 rounded-lg">
          <TabsTrigger value="assigned" className="px-6">Assigned to me</TabsTrigger>
          <TabsTrigger value="create" className="px-6">Create new</TabsTrigger>
        </TabsList>

        <TabsContent value="assigned" className="py-8">
          <p className="text-slate-400 text-sm">No projects assigned yet.</p>
        </TabsContent>

        <TabsContent value="create" className="py-8">
          <div className="max-w-xl space-y-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400">Project Name</label>
              <input type="text" className="w-full border-b border-slate-200 py-2 focus:outline-none focus:border-logo-teal text-sm bg-transparent" placeholder="Enter project name" />
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400">Duration</label>
                <input type="text" className="w-full border-b border-slate-200 py-2 focus:outline-none focus:border-logo-teal text-sm bg-transparent" placeholder="e.g. 4 weeks" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400">Course</label>
                <input type="text" className="w-full border-b border-slate-200 py-2 focus:outline-none focus:border-logo-teal text-sm bg-transparent" placeholder="e.g. Engineering" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-400">Goal</label>
              <textarea className="w-full border-b border-slate-200 py-2 focus:outline-none focus:border-logo-teal text-sm bg-transparent min-h-[60px] resize-none" placeholder="What is the goal?"></textarea>
            </div>

            <Button className="bg-logo-teal hover:bg-logo-teal/90 text-sm font-semibold rounded-none border-b-2 border-logo-teal/20">
              Create Project
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Projects;
