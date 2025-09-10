export default function KillCam({ alert }: { alert: any }) {
  return (
    <div className="h-full border border-[#00FF41]/30 bg-black/95 p-6 relative flex flex-col overflow-hidden">
      <div className="text-xs font-bold border-b border-[#00FF41]/20 pb-3 mb-4">Forensic_Memory_Dump</div>
      {alert ? (
        <div className="font-mono text-[10px] text-[#FF003C]">
          <div className="break-all opacity-60 mb-10">{alert.hexDump}</div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
