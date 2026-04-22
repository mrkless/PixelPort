import { useBuilderStore } from '../../store/builderStore'
import BaseTemplate from '../Template/BaseTemplate'

export default function PreviewPanel() {
  const data = useBuilderStore(state => state.data)
  const settings = useBuilderStore(state => state.settings)

  return (
    <div className="w-full h-full bg-white overflow-y-auto">
      <BaseTemplate data={data} settings={settings} />
    </div>
  )
}
