import { Dialog, DialogHeader } from "@/components/ui/dialog";
import { DialogContent, DialogTitle, DialogTrigger } from "@radix-ui/react-dialog";
import { SquarePen } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

const edittext = () =>{

    return(

      

              <Dialog>
                  <DialogTrigger asChild>
                    <SquarePen size={16} className="cursor-pointer">
                      </SquarePen>
                      </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Editar tarefa</DialogTitle>
                      </DialogHeader>
                      <div className="flex gap-2">
                        <Input placeholder="editat tarefa "></Input>
                        <Button>Editar</Button>
                      </div>
                  </DialogContent>
                </Dialog>


    



    )

}

export default edittext 

