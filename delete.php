<?php
// dados_exemplo.php - Inserir dados de exemplo para teste

include("conexao.php");

// Verificar se já existem dados
$sql_check = "SELECT COUNT(*) as total FROM residuos";
$result = mysqli_query($conexao, $sql_check);
$row = mysqli_fetch_assoc($result);

if ($row['total'] > 0) {
    echo "O banco já contém dados. Não é necessário inserir dados de exemplo.<br>";
    exit();
}

// Dados de exemplo para resíduos
$residuos = [
    ['Plástico', 150.50, 'Área Administrativa', '2024-01-15', 'Reciclagem'],
    ['Papel', 85.25, 'Escritórios', '2024-01-16', 'Reciclagem'],
    ['Orgânico', 200.00, 'Refeitório', '2024-01-17', 'Compostagem'],
    ['Metal', 45.75, 'Oficina', '2024-01-18', 'Reciclagem'],
    ['Vidro', 32.50, 'Refeitório', '2024-01-19', 'Reciclagem']
];

foreach ($residuos as $residuo) {
    $tipo = $residuo[0];
    $quantidade = $residuo[1];
    $local = $residuo[2];
    $data = $residuo[3];
    $destino = $residuo[4];
    
    $sql = "INSERT INTO residuos (tipo, quantidade, local_coleta, data_coleta, destino, usuario_id) 
            VALUES ('$tipo', '$quantidade', '$local', '$data', '$destino', 1)";
    mysqli_query($conexao, $sql);
}

echo "Dados de resíduos inseridos!<br>";

// Dados de exemplo para energia
$energia = [
    ['Área Administrativa', 1250.75, 'mensal', '2024-01-01', 1500.90],
    ['Produção', 4850.25, 'mensal', '2024-01-01', 5820.30],
    ['Iluminação Externa', 320.50, 'mensal', '2024-01-01', 384.60]
];

foreach ($energia as $consumo) {
    $area = $consumo[0];
    $valor = $consumo[1];
    $periodo = $consumo[2];
    $data = $consumo[3];
    $custo = $consumo[4];
    
    $sql = "INSERT INTO energia (area, consumo, periodo, data_registro, custo, usuario_id) 
            VALUES ('$area', '$valor', '$periodo', '$data', '$custo', 1)";
    mysqli_query($conexao, $sql);
}

echo "Dados de energia inseridos!<br>";

// Dados de exemplo para água
$agua = [
    ['Fábrica Principal', 125.50, 'mensal', '2024-01-01', 850.75],
    ['Escritórios', 45.25, 'mensal', '2024-01-01', 307.70],
    ['Jardins', 18.75, 'mensal', '2024-01-01', 127.50]
];

foreach ($agua as $consumo) {
    $local = $consumo[0];
    $valor = $consumo[1];
    $periodo = $consumo[2];
    $data = $consumo[3];
    $custo = $consumo[4];
    
    $sql = "INSERT INTO agua (local, consumo, periodo, data_registro, custo, usuario_id) 
            VALUES ('$local', '$valor', '$periodo', '$data', '$custo', 1)";
    mysqli_query($conexao, $sql);
}

echo "Dados de água inseridos!<br>";

// Dados de exemplo para contratos
$contratos = [
    ['EcoColeta Ltda.', 'Coleta de Resíduos', 'CONTR-2024-001', 25000.00, '2024-01-01', '2024-12-31', 'ativo'],
    ['GreenEnergy S.A.', 'Fornecimento de Energia', 'CONTR-2024-002', 150000.00, '2024-01-01', '2024-06-30', 'renovacao_pendente'],
    ['AquaPure Solutions', 'Gestão Hídrica', 'CONTR-2024-003', 85000.00, '2024-01-01', '2024-12-31', 'ativo']
];

foreach ($contratos as $contrato) {
    $fornecedor = $contrato[0];
    $tipo = $contrato[1];
    $numero = $contrato[2];
    $valor = $contrato[3];
    $inicio = $contrato[4];
    $fim = $contrato[5];
    $status = $contrato[6];
    
    $sql = "INSERT INTO contratos (fornecedor, tipo, numero_contrato, valor, data_inicio, data_fim, status, usuario_id) 
            VALUES ('$fornecedor', '$tipo', '$numero', '$valor', '$inicio', '$fim', '$status', 1)";
    mysqli_query($conexao, $sql);
}

echo "Dados de contratos inseridos!<br>";

// Dados de exemplo para metas
$metas = [
    ['Redução de Resíduos Plásticos', 'Reduzir consumo de plástico em 20%', 'residuos', 20, 15, '%', '2024-01-01', '2024-12-31', 'ativa'],
    ['Economia de Energia', 'Economizar 15% no consumo energético', 'energia', 15, 8, '%', '2024-01-01', '2024-12-31', 'ativa'],
    ['Redução Consumo Água', 'Diminuir consumo de água em 25%', 'agua', 25, 18, '%', '2024-01-01', '2024-06-30', 'ativa']
];

foreach ($metas as $meta) {
    $titulo = $meta[0];
    $descricao = $meta[1];
    $tipo = $meta[2];
    $valor_meta = $meta[3];
    $valor_atual = $meta[4];
    $unidade = $meta[5];
    $inicio = $meta[6];
    $fim = $meta[7];
    $status = $meta[8];
    
    $sql = "INSERT INTO metas (titulo, descricao, tipo, valor_meta, valor_atual, unidade, data_inicio, data_fim, status, usuario_id) 
            VALUES ('$titulo', '$descricao', '$tipo', '$valor_meta', '$valor_atual', '$unidade', '$inicio', '$fim', '$status', 1)";
    mysqli_query($conexao, $sql);
}

echo "Dados de metas inseridos!<br>";
echo "<h3>Dados de exemplo inseridos com sucesso!</h3>";
echo "<p>Agora você pode testar o sistema com dados reais.</p>";

mysqli_close($conexao);
?>