import { icons } from 'lucide-react'
import React, { useState } from 'react'
type IconePickerProps = {
  selected: string,
  onIconSelect: (icon: string) => void
}
type IconName = keyof typeof icons
const IconPicker: React.FC<IconePickerProps> = ({ selected, onIconSelect }) => {
  const [selectedIcone, setselectedIcone] = useState<string>(selected);
  const [searchText, setsearchText] = useState<string>('');
  const SelectedIconComponent = selectedIcone && icons[selectedIcone as IconName] ? icons[selectedIcone as IconName] : null

  const iconNamess : IconName [] = Object.keys(icons) as IconName[]
  const filteredIconNames = iconNamess.filter((iconname)=>{
    return iconname.toLowerCase().includes(searchText.toLowerCase())

  } )
  const handleIconClick =(iconname:IconName)=>{
      setselectedIcone(iconname)
      onIconSelect(iconname)
      const modal  = document.getElementById('my_modal_3') as HTMLDialogElement
      if (modal) {
        modal.close()
      }
  } 
  return (
    <div>

      <button className="btn" onClick={() => (document.getElementById('my_modal_3') as HTMLDialogElement).showModal()}>{SelectedIconComponent ? <SelectedIconComponent
      size={20}
      />:null }</button>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          <input type="text" 
          className='input input-bordered w-full my-4'
          placeholder='Rechercher une icone'
          value={searchText}
          onChange={(e)=>setsearchText(e.target.value)}
          />
          <div>
            <div className="grid grid-cols-6 gap-2">
            {filteredIconNames.map((filterIcon,keys)=>{
              const IconComponent = icons[filterIcon]
              return(
                <button 
                className={`btn ${selectedIcone === filterIcon ? 'btn-accent' : ''}`}
                onClick={()=>handleIconClick(filterIcon)}
                key={keys}>
                  <IconComponent size={30}/>
                </button>
              )
            })}
            </div>
          </div>
        </div>
      </dialog>
    </div>
  )
}

export default IconPicker
