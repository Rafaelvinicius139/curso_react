
import { AlertDialog, AlertDialogContent,  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"
import { Card, CardContent} from "@/components/ui/card"
import { Dialog, DialogHeader } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input"
import { AlertDialogAction, AlertDialogCancel, AlertDialogTrigger } from "@radix-ui/react-alert-dialog";
import { DialogContent, DialogTitle, DialogTrigger } from "@radix-ui/react-dialog";
import { Separator } from "@radix-ui/react-separator"


import {   Plus, List, Check,ArrowDownRight,SquarePen, Trash, ListCheck,Sigma } from 'lucide-react';





const Home = () =>{

  return(
    <main className="w-full h-screen bg-gray-100 flex justify-center items-center">
     
      
        <Card className="w-lg p-4">
        <div className="flex gap-2">
          <Input placeholder="adicionar tarefa"></Input>
         <Button><Plus/>cadastra</Button>
         </div>

         <Separator></Separator>
         <CardContent>
            <div className="flex gap-2">
              <Badge className="cursor-pointer"><List></List>todos</Badge>
              <Badge className="cursor-pointer" variant="outline"><ArrowDownRight></ArrowDownRight> Finalisadas</Badge>
                <Badge className="cursor-pointer" variant="outline"><Check></Check>Concluidas</Badge>
                
            </div>

            <div className=" mt-4">
              <div className=" h-14 flex justify-between items-center">
                <div className="w-2 h-full bg-green-300 "></div>
                <p className="flex-1 px-2">estudar react</p>
                <div className="flex items-center gap-2">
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
                  <Trash size={16} className="cursor-pointer"></Trash>
                </div >
                
                </div>
            </div>

          

              

            <div className=" flex justify-between mt-4" >

             <div  className=" flex gap-2 items-center">
              <ListCheck size={18}></ListCheck>
              <p className="text-xs">tarefa concluidas</p>
             </div>

             

             
             <AlertDialog>
              <AlertDialogTrigger asChild> 

                <Button className="text-xs h-7 cursor-pointer" variant="outline"><Trash ></Trash>Limpar tarefas concluidas </Button>
                
                
                
                        </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Tem certesa que vc quer excluir x itens </AlertDialogTitle>
                 
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Continue</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

             </div>

             <div className="h-2 n-ful">

              <div className="h-full  bg-blue-500 rounded-b-md"  style={{width:"50%"}}>

              
              </div>

              <div className="flex justify-end items-center mt-2 gap-2">
                <Sigma size={18}></Sigma>
                <p>3 tarefas no total </p>

              </div>

              

             </div>

         </CardContent>
   </Card> 


    </main>
  )

}

export default Home