import ZineLibrary from '@/components/ZineLibrary'
import { zines } from '@/data/zines'

export default function ZinePage() {
  return <ZineLibrary zines={zines} />
}
