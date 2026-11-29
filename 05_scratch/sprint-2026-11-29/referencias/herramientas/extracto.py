import re,sys
for f in sys.argv[1:]:
    print("=========", f)
    for line in open(f):
        if line.startswith("### "): print("\n"+line.strip())
        for k,n in (("Qué hacen",260),("Modelo de negocio",240),("Qué le robamos",760),("Cuidado",260),("Cómo usan la IA",240)):
            if line.startswith("- **"+k):
                print("  "+line.strip()[:n])
        if re.match(r"^\s+\d\. ", line) and rob: print("  "+line.strip()[:260])
        if line.startswith("- **"): rob = line.startswith("- **Qué le robamos")
        if line.startswith("## "): rob=False
